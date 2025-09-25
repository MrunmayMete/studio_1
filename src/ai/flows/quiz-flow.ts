
'use server';

/**
 * @fileOverview A Genkit flow for generating quizzes.
 *
 * - generateQuiz - A function that generates a quiz on a given topic.
 * - QuizInput - The input type for the quiz generation flow.
 * - Quiz - The output type for the quiz generation flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const QuizInputSchema = z.object({
  topic: z.string().describe('The topic for the quiz questions.'),
  count: z.number().describe('The number of questions to generate.'),
});
export type QuizInput = z.infer<typeof QuizInputSchema>;

export const QuizQuestionSchema = z.object({
    question: z.string().describe('The quiz question.'),
    options: z.array(z.string()).describe('A list of 4 possible answers.'),
    correctAnswer: z.string().describe('The correct answer from the options.'),
});
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export const QuizSchema = z.object({
  topic: z.string().describe('The topic of the quiz.'),
  questions: z.array(QuizQuestionSchema).describe('The list of quiz questions.'),
});
export type Quiz = z.infer<typeof QuizSchema>;

export async function generateQuiz(input: QuizInput): Promise<Quiz> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'quizPrompt',
  input: { schema: QuizInputSchema },
  output: { schema: QuizSchema },

  prompt: `
    You are an expert educator creating a multiple-choice quiz.
    Generate a quiz with {{count}} questions about the topic: {{topic}}.
    Each question must have exactly 4 options, and one must be the correct answer.
    The questions should be suitable for a student in grades 6-10 in India.
    Ensure the questions are clear, concise, and directly related to the topic.
    Return the output in the specified JSON format.
  `,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: QuizInputSchema,
    outputSchema: QuizSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate quiz.');
    }
    // Also pass the topic through to the output object
    return { ...output, topic: input.topic };
  }
);
