import { type SchemaTypeDefinition } from "sanity";

import product from "./product";
import category from "./category";
import material from "./material";
import finish from "./finish";
import inspiration from "./inspiration";
import room from "./room";
import project from "./project";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    product,
    category,
    material,
    finish,
    inspiration,
    room,
    project,
  ],
};