import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod"

const projetos = defineCollection({
    loader: glob({base: "src/content/projetos", pattern: "*.md"}),
    schema: z.object({
        titulo: z.string(),
        descricao: z.string(),
        data: z.date(),
        repositorio: z.string(),
        tecnologias: z.array(z.string()),
        imagem: z.string().optional()
    })
})

export const collections = {projetos} 