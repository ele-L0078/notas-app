import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const notas = pgTable("notas", {
  id: serial("id").primaryKey(),
  titulo: text("titulo").notNull(),
  contenido: text("contenido").notNull(),
  latitud: text("latitud"),
  longitud: text("longitud"),
  archivada: boolean("archivada").default(false).notNull(),
  creadaEn: timestamp("creada_en").defaultNow().notNull(),
});