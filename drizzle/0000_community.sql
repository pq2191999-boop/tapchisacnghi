CREATE TABLE IF NOT EXISTS reactions(article INTEGER NOT NULL,reader TEXT NOT NULL,mood INTEGER NOT NULL CHECK(mood BETWEEN 0 AND 3),PRIMARY KEY(article,reader));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS comments(id INTEGER PRIMARY KEY AUTOINCREMENT,article INTEGER NOT NULL,reader TEXT NOT NULL,name TEXT NOT NULL,body TEXT NOT NULL,created INTEGER NOT NULL,parent INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS comments_by_article ON comments(article,created);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS comments_by_reader ON comments(reader,created);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS lanterns(id INTEGER PRIMARY KEY AUTOINCREMENT,reader TEXT NOT NULL,body TEXT NOT NULL,colour INTEGER NOT NULL,created INTEGER NOT NULL,hidden INTEGER DEFAULT 0);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS lantern_hearts(lantern INTEGER NOT NULL,reader TEXT NOT NULL,PRIMARY KEY(lantern,reader));
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS lantern_recent ON lanterns(reader,created);
