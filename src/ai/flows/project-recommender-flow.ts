'use server';
/**
 * @fileOverview This file defines a Genkit flow for recommending rural fencing projects.
 *
 * - recommendProjects - A function that handles the project recommendation process.
 * - ProjectRecommenderInput - The input type for the recommendProjects function.
 * - ProjectRecommenderOutput - The return type for the recommendProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectRecommendationSchema = z.object({
  id: z
    .string()
    .describe(
      'Unique identifier for the project, e.g., "001", "018", "042".'
    ),
  name: z.string().describe('The name of the recommended project.'),
  description: z
    .string()
    .describe('A brief description of the project, highlighting its features.'),
  area: z
    .string()
    .describe('The typical area the project is designed for, e.g., "1 Hectare", "0.5ha".'),
  bioma: z
    .string()
    .describe('The Brazilian biome the project is best suited for, e.g., "Cerrado", "Mata Atlântica".'),
  reason: z
    .string()
    .describe(
      'A concise explanation of why this project is suitable given the user\'s input.'
    ),
});

const ProjectRecommenderInputSchema = z.object({
  soilType: z
    .string()
    .describe('The type of soil on the land, e.g., "sandy", "clay", "fertile".'),
  animalsRaised: z
    .string()
    .describe(
      'The types of animals being raised or planned to be raised, e.g., "beef cattle", "sheep and goats", "poultry".'
    ),
  geographicalRegion: z
    .string()
    .describe(
      'The geographical region or Brazilian biome of the land, e.g., "Cerrado", "Northeast", "Pampa".'
    ),
  additionalDetails: z
    .string()
    .optional()
    .describe('Any other relevant details about the land or farming goals.'),
});
export type ProjectRecommenderInput = z.infer<typeof ProjectRecommenderInputSchema>;

const ProjectRecommenderOutputSchema = z.object({
  recommendations: z
    .array(ProjectRecommendationSchema)
    .min(1)
    .max(3)
    .describe('A list of 1 to 3 recommended fencing projects based on the input.'),
  summary: z
    .string()
    .describe(
      'A summary explaining the overall recommendation and how the projects address the user\'s needs.'
    ),
});
export type ProjectRecommenderOutput = z.infer<typeof ProjectRecommenderOutputSchema>;

export async function recommendProjects(
  input: ProjectRecommenderInput
): Promise<ProjectRecommenderOutput> {
  return projectRecommenderFlow(input);
}

const projectRecommenderPrompt = ai.definePrompt({
  name: 'projectRecommenderPrompt',
  input: {schema: ProjectRecommenderInputSchema},
  output: {schema: ProjectRecommenderOutputSchema},
  prompt: `Você é um engenheiro agrônomo especialista em planejamento rural e cercamento de propriedades, com vasto conhecimento sobre os mais de 100 projetos de cercamento rural disponíveis no catálogo AgroPlanos Premium 2026. Estes projetos cobrem áreas de 0.5 a 10 hectares, para diversos tipos de criação (bovinos de corte, bovinos leiteiros, ovinos, caprinos, suínos, aves e sistemas mistos de produção+cultivo), e são adaptados para os principais biomas brasileiros (Cerrado, Mata Atlântica, Caatinga, Amazônia, Pampa). O catálogo também inclui projetos especiais como cercamento elétrico, divisão agroflorestal, piquetes de rotação intensiva e cercamento para hortas e pomares domésticos.

Com base nas seguintes características da terra do usuário, recomende os 1 a 3 projetos de cercamento mais adequados do catálogo. Para cada recomendação, forneça o ID do projeto (pode ser um ID simulado como "001", "018"), o nome, uma breve descrição, a área típica que cobre, o bioma para o qual é adequado e uma razão clara e concisa para a recomendação.

Depois de listar as recomendações, forneça um resumo geral explicando como essas recomendações atendem às necessidades do usuário.

Características da Terra do Usuário:
Tipo de Solo: {{{soilType}}}
Animais Criados: {{{animalsRaised}}}
Região Geográfica/Bioma: {{{geographicalRegion}}}
Detalhes Adicionais: {{{additionalDetails}}}`,
});

const projectRecommenderFlow = ai.defineFlow(
  {
    name: 'projectRecommenderFlow',
    inputSchema: ProjectRecommenderInputSchema,
    outputSchema: ProjectRecommenderOutputSchema,
  },
  async (input) => {
    const {output} = await projectRecommenderPrompt(input);
    if (!output) {
      throw new Error('Failed to get a recommendation from the AI.');
    }
    return output;
  }
);
