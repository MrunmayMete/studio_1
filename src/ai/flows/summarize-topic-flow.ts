
'use server';

/**
 * @fileOverview A Genkit flow for generating an article with questions.
 *
 * - summarizeTopic - A function that generates content for a given topic.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import type { Article, ArticleInput } from '@/lib/types';

const QuizQuestionSchema = z.object({
    question: z.string().describe('The quiz question.'),
    options: z.array(z.string()).describe('A list of 4 possible answers.'),
    correctAnswer: z.string().describe('The correct answer from the options.'),
});

const ArticleParagraphSchema = z.object({
  paragraph: z.string().describe('A paragraph of content for the article.'),
  questions: z
    .array(QuizQuestionSchema)
    .length(2)
    .describe('A list of exactly two questions about the paragraph.'),
});

const ArticleSchema = z.object({
  title: z.string().describe('The title of the article.'),
  paragraphs: z
    .array(ArticleParagraphSchema)
    .describe('An array of paragraphs, each with two questions.'),
});

const ArticleInputSchema = z.object({
  topic: z.string().describe('The topic to generate an article about.'),
});

export async function summarizeTopic(input: ArticleInput): Promise<Article> {
  return summarizeTopicFlow(input);
}

const summarizeTopicPrompt = ai.definePrompt({
  name: 'summarizeTopicPrompt',
  input: { schema: ArticleInputSchema },
  output: { schema: ArticleSchema },
  prompt: `
    You are an expert educator and content creator. Your task is to generate an educational article about the given topic: {{topic}}.
    The article should be broken down into multiple paragraphs.
    For each paragraph, you must create exactly two multiple-choice questions to test the reader's understanding of that specific paragraph.
    Each question must have 4 options and a correct answer.
    The content should be engaging and suitable for a student in grades 6-10 in India.
    Return the output in the specified JSON format.
  `,
});

const summarizeTopicFlow = ai.defineFlow(
  {
    name: 'summarizeTopicFlow',
    inputSchema: ArticleInputSchema,
    outputSchema: ArticleSchema,
  },
  async (input) => {
    const { output } = await summarizeTopicPrompt(input);
    if (!output) {
      throw new Error('Failed to generate article.');
    }
    return output;
  }
);
