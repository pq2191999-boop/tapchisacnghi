const response=(body,status=200)=>Response.json(body,{status,headers:{'cache-control':'no-store'}});
export default {async fetch(req,env) {
 const uri=new URL(req.url);
 if(uri.pathname==='/api/river'){
  if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('application/json')||req.headers.get('sec-fetch-site')==='cross-site'||Number(req.headers.get('content-length')||0)>4096)return response({},400)
  try{
   const {reader,op,colour,body,id}=await req.json()
   if(typeof reader!=='string'||!/^[a-f0-9]{36}$/.test(reader))return response({},400)
   const query=(s,...v)=>env.DB.prepare(s).bind(...v)
   if(op==='send'){
    if(typeof body!=='string'||!body.trim()||body.length>200||!Number.isInteger(colour)||colour<0||colour>4||/https?:|www\.|[\w.-]+@[\w.-]+|\d{9}/i.test(body))return response({},400)
    const r=await query('insert into lanterns(reader,body,colour,created) select ?,?,?,? where not exists(select 1 from lanterns where reader=? and created>?)',reader,body.trim(),colour,Date.now(),reader,Date.now()-10000).run()
    if(!r.meta.changes)return response({},429)
   }else if(op!=='list'){
    if(!Number.isInteger(id)||id<1)return response({},400)
    if(op==='report')await query('update lanterns set hidden=1 where id=?',id).run()
    else if(op==='delete')await query("update lanterns set hidden=1,body='' where id=? and reader=?",id,reader).run()
    else if(op==='love')await query('insert or ignore into lantern_hearts(lantern,reader) select id,? from lanterns where id=? and hidden=0',reader,id).run()
    else if(op==='undo')await query('delete from lantern_hearts where lantern=? and reader=?',id,reader).run()
    else return response({},400)
   }
   const list=await query('select id,body,colour,reader=? as mine,(select count(*) from lantern_hearts where lantern=l.id) as hearts,exists(select 1 from lantern_hearts where lantern=l.id and reader=?) as liked from lanterns l where hidden=0 order by id desc limit 18',reader,reader).all()
   const total=await query('select count(*) as n from lanterns where hidden=?',0).first()
   return response({rows:list.results,n:total.n})
  }catch{return response({},503)}
 }
 const target=/^\/api\/articles\/(\d{1,2})$/.exec(uri.pathname);
 if(!target)return env.ASSETS?env.ASSETS.fetch(req):new Response('Not found',{status:404});
 const id=Number(target[1]);
 if(id<1||id>48)return response({error:'article'},404);
 let data={}
 if(req.method==='POST'){
  if(!req.headers.get('Content-Type')?.startsWith('application/json')||Number(req.headers.get('content-length')||0)>10000)return response({error:'type'},400);
  try{data=await req.json()}catch{return response({error:'json'},400)}
  if(!data||typeof data!=='object')return response({error:'json'},400)
 }
 const viewer=data.reader||req.headers.get('X-Reader')||'';
 if(typeof viewer!=="string"||!/^[a-f0-9-]{36}$/.test(viewer))return response({error:'reader'},400);
 const db=env.DB;
 const sql=(s,...args)=>db.prepare(s).bind(...args);
 try{
 if(req.method==='POST'&&data.action!=='read'){
  if(req.headers.get('sec-fetch-site')==='cross-site')return response({error:'origin'},403);
  if(data.action==='react'&&Number.isInteger(data.value)&&data.value>=-1&&data.value<=3){
   if(data.value===-1)await sql('delete from reactions where article=? and reader=?',id,viewer).run();
   else await sql('insert into reactions(article,reader,mood) values(?,?,?) on conflict(article,reader) do update set mood=excluded.mood',id,viewer,data.value).run()
  }else if(data.action==='post'){
   const name=String(data.name||'').trim().slice(0,50),text=String(data.text||'').trim(),parent=Number(data.parent||0);
   if(!name||!text||text.length>1500)return response({error:'empty'},400);
   if(parent&&!await sql('select id from comments where article=? and id=? and parent=0',id,parent).first())return response({error:'parent'},400);
   const now=Date.now();
   const r=await sql('insert into comments(article,reader,name,body,created,parent) select ?,?,?,?,?,? where (select count(*) from comments where reader=? and created>?)<8',id,viewer,name,text,now,parent,viewer,now-60000).run();
   if(!r.meta.changes)return response({error:'rate'},429)
  }else if(data.action==='delete'&&Number.isInteger(data.id)){
   await sql("update comments set body='',name='' where article=? and id=? and reader=?",id,data.id,viewer).run()
  }else return response({error:'invalid'},400)
 }else if(req.method!=='GET'&&req.method!=='POST')return response({error:'method'},405);
 const [m,c]=await db.batch([
 sql('select mood,count(*) as n,max(case when reader=? then 1 else 0 end) as mine from reactions where article=? group by mood',viewer,id),
 sql("select id,name,body,created,parent,(reader=?) as mine from comments where article=? and (body<>'' or id in (select parent from comments where article=? and body<>'')) order by created desc,id desc",viewer,id,id)]);
 const counts=[0,0,0,0];let own=-1;
 for(const row of m.results){counts[row.mood]=row.n;if(row.mine)own=row.mood}
 return response({counts,own,comments:c.results})
 }catch(err){console.error('Community query failed',err.name);return response({error:'unavailable'},503)}
}}
