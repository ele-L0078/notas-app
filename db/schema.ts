import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  integer,
} from "drizzle-orm/pg-core";

export const usuarios = pgTable("usuarios", {
  id: serial("id").primaryKey(),
  nombre: text("nombre").notNull(),
  usuario: text("usuario").notNull().unique(),
  password: text("password").notNull(),
  creadoEn: timestamp("creado_en").defaultNow().notNull(),
});

export const notas = pgTable("notas", {
  id: serial("id").primaryKey(),
  usuarioId: integer("usuario_id")
    .notNull()
    .references(() => usuarios.id, { onDelete: "cascade" }),
  titulo: text("titulo").notNull(),
  contenido: text("contenido").notNull(),
  latitud: text("latitud"),
  longitud: text("longitud"),
  archivada: boolean("archivada").default(false).notNull(),
  creadaEn: timestamp("creada_en").defaultNow().notNull(),
});