import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const perfumes = sqliteTable("perfumes", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    title: text("title").notNull(),
    price: real("price").notNull(),
    url: text("url").notNull(),
});

export const comments = sqliteTable("comments", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    email: text("email").notNull(),
    rating: integer("raiting").notNull(),
    content: text("content").notNull(),
});
