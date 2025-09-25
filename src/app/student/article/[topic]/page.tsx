
'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { summarizeTopic } from '@/ai/flows/summarize-topic-flow';
import { useToast } from '@/hooks/use-toast';
import { useReadingProgress } from '@/hooks/use-reading-progress';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import { CheckCircle, XCircle, BookOpen, Sparkles, PartyPopper } from 'lucide-react';
import type { Article, ArticleParagraph, QuizQuestion } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

type Status = 'loading' | 'active' | 'completed' | 'error';

function Question({
  question,
  onAnswer,
  isAnswered,
}: {
  question: QuizQuestion;
  onAnswer: (isCorrect: boolean) => void;
  isAnswered: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(isAnswered);

  const handleSelect = (value: string) => {
    if (submitted) return;
    setSelected(value);
  };

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    onAnswer(selected === question.correctAnswer);
  };

  return (
    <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
      <p className="font-semibold">{question.question}</p>
      <RadioGroup value={selected ?? ''} onValueChange={handleSelect}>
        {question.options.map((option) => {
          const isCorrect = option === question.correctAnswer;
          const isSelected = option === selected;
          let indicator = '';
          if (submitted) {
            if (isCorrect) indicator = 'border-green-500 bg-green-100 dark:bg-green-900/50';
            else if (isSelected) indicator = 'border-red-500 bg-red-100 dark:bg-red-900/50';
          }
          return (
            <div key={option} className={`flex items-center space-x-3 rounded-md border p-3 transition-all ${indicator}`}>
              <RadioGroupItem value={option} id={`${question.question}-${option}`} disabled={submitted} />
              <Label htmlFor={`${question.question}-${option}`} className="flex-1 cursor-pointer">
                {option}
              </Label>
              {submitted &&
                (isCorrect ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : isSelected ? (
                  <XCircle className="h-5 w-5 text-red-600" />
                ) : null)}
            </div>
          );
        })}
      </RadioGroup>
      {!submitted && (
        <Button onClick={handleSubmit} disabled={!selected}>
          Check Answer
        </Button>
      )}
    </div>
  );
}

function Paragraph({
  item,
  paragraphIndex,
  answeredState,
  onQuestionAnswered
}: {
  item: ArticleParagraph;
  paragraphIndex: number;
  answeredState: boolean[];
  onQuestionAnswered: (paragraphIndex: number, questionIndex: number) => void;
}) {
  const allAnswered = answeredState.every(Boolean);

  return (
    <div className="space-y-4 py-8">
      <p className="leading-relaxed text-foreground/90">{item.paragraph}</p>
      {allAnswered && (
         <Alert className="border-green-500 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
            <Sparkles className="h-4 w-4 !text-green-600" />
            <AlertTitle>Knowledge Checked!</AlertTitle>
            <AlertDescription>You've answered the questions for this section.</AlertDescription>
        </Alert>
      )}
      {!allAnswered && (
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <span className="flex items-center gap-2 font-headline text-lg text-primary">
                <BookOpen className="h-5 w-5" /> Test Your Knowledge
              </span>
            </AccordionTrigger>
            <AccordionContent className="space-y-6 pt-4">
              <Question
                question={item.questions[0]}
                onAnswer={() => onQuestionAnswered(paragraphIndex, 0)}
                isAnswered={answeredState[0]}
              />
              <Question
                question={item.questions[1]}
                onAnswer={() => onQuestionAnswered(paragraphIndex, 1)}
                isAnswered={answeredState[1]}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}

export default function ArticlePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const topic = decodeURIComponent(params.topic as string);

  const [status, setStatus] = useState<Status>('loading');
  const [article, setArticle] = useState<Article | null>(null);

  const totalQuestions = useMemo(() => (article?.paragraphs.length ?? 0) * 2, [article]);

  const { answeredQuestions, markAsAnswered, hasAnsweredAll, resetProgress } =
    useReadingProgress(topic, article?.paragraphs.length ?? 0);

  const [answeredState, setAnsweredState] = useState<boolean[][]>([]);

  useEffect(() => {
    async function fetchArticle() {
      setStatus('loading');
      resetProgress();
      try {
        const result = await summarizeTopic({ topic });
        if (result && result.paragraphs.length > 0) {
          setArticle(result);
          const initialAnsweredState = result.paragraphs.map(p =>
            p.questions.map((_, qIndex) => {
              const pIndex = result.paragraphs.indexOf(p);
              return answeredQuestions.includes(`${pIndex}-${qIndex}`);
            })
          );
          setAnsweredState(initialAnsweredState);
          setStatus('active');
        } else {
          throw new Error('Failed to generate article content.');
        }
      } catch (error) {
        console.error(error);
        setStatus('error');
      }
    }
    if (topic) {
      fetchArticle();
    }
  }, [topic, toast, resetProgress]);

  const handleQuestionAnswered = (paragraphIndex: number, questionIndex: number) => {
    markAsAnswered(paragraphIndex, questionIndex);
    setAnsweredState(prev => {
      const newState = [...prev];
      newState[paragraphIndex][questionIndex] = true;
      return newState;
    });
  };

  const handleCompleteReading = () => {
    if (hasAnsweredAll(article?.paragraphs.length ?? 0)) {
      setStatus('completed');
      toast({
        title: "Resource Completed!",
        description: "You've earned 5 Eco Points!",
      });
    }
  };
  
  if (status === 'loading') {
    return (
      <div className="container mx-auto p-4 md:p-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <Skeleton className="h-12 w-3/4" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-5/6" />
          </div>
          <Skeleton className="h-24 w-full" />
           <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-4/6" />
          </div>
        </div>
      </div>
    );
  }

  if (status === 'error') {
     return (
      <div className="container mx-auto p-4 md:p-8">
        <Alert variant="destructive">
          <AlertTitle>Failed to Load Article</AlertTitle>
          <AlertDescription>
            There was a problem generating the article for "{topic}". Please go back and try again.
          </AlertDescription>
           <div className="mt-4">
                <Button onClick={() => router.back()}>Go Back</Button>
            </div>
        </Alert>
      </div>
    )
  }

  if (status === 'completed') {
    return (
        <div className="container mx-auto flex items-center justify-center p-4 md:p-8" style={{minHeight: 'calc(100vh - 8rem)'}}>
        <Card className="max-w-2xl text-center">
            <CardHeader>
                <div className="mx-auto w-fit rounded-full bg-green-100 p-4 dark:bg-green-900/50">
                    <PartyPopper className="h-12 w-12 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="font-headline text-4xl">Article Complete!</CardTitle>
                <CardDescription>You've successfully finished reading and answering questions about {topic}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-xl">Great job expanding your knowledge!</p>
                <Badge>+5 Eco Points Earned!</Badge>
            </CardContent>
            <CardFooter className="flex-col gap-4">
                 <Button onClick={() => router.push('/student/resources')}>Back to Resources</Button>
            </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 border-b pb-4">
          <h1 className="font-headline text-5xl text-primary">
            {article?.title}
          </h1>
        </header>
        <main>
          {article?.paragraphs.map((p, i) => (
            <Paragraph
              key={i}
              item={p}
              paragraphIndex={i}
              answeredState={answeredState[i] || [false, false]}
              onQuestionAnswered={handleQuestionAnswered}
            />
          ))}
        </main>
        <footer className="mt-8 border-t pt-8 text-center">
           <Button
            size="lg"
            onClick={handleCompleteReading}
            disabled={!hasAnsweredAll(article?.paragraphs.length ?? 0)}
          >
            Complete Reading
          </Button>
          {!hasAnsweredAll(article?.paragraphs.length ?? 0) && (
            <p className="mt-2 text-sm text-muted-foreground">
              Answer all questions to complete the article.
            </p>
          )}
        </footer>
      </div>
    </div>
  );
}
