
"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { generateQuiz } from '@/ai/flows/quiz-flow';
import type { QuizQuestion } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, PartyPopper, RotateCw, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type QuizStatus = 'loading' | 'active' | 'completed' | 'error';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const topic = decodeURIComponent(params.topic as string);

  const [status, setStatus] = useState<QuizStatus>('loading');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    async function fetchQuiz() {
      setStatus('loading');
      try {
        const quiz = await generateQuiz({ topic, count: 5 });
        if (quiz && quiz.questions.length > 0) {
          setQuestions(quiz.questions);
          setStatus('active');
        } else {
          throw new Error("Failed to generate quiz questions.");
        }
      } catch (error) {
        console.error(error);
        setStatus('error');
        toast({
          variant: 'destructive',
          title: 'Error Generating Quiz',
          description: 'Could not generate quiz questions. Please try again.',
        });
      }
    }
    if (topic) {
      fetchQuiz();
    }
  }, [topic, toast]);

  const handleNext = () => {
    if (selectedAnswer === null) {
      toast({
        variant: 'destructive',
        title: 'No answer selected',
        description: 'Please choose an answer before proceeding.',
      });
      return;
    }

    let updatedScore = score;
    const isCorrect = selectedAnswer === questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      updatedScore = score + 1;
      setScore(updatedScore);
    }
    setShowResult(true);

    setTimeout(() => {
      setShowResult(false);
      setSelectedAnswer(null);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setStatus('completed');
        toast({
          title: "Quiz Completed!",
          description: `You earned ${updatedScore} Eco Points!`,
        });
      }
    }, 1500);
  };
  
  const currentQuestion = questions[currentQuestionIndex];

  if (status === 'loading') {
    return (
      <div className="container mx-auto p-4 md:p-8">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
          <CardFooter>
            <Skeleton className="h-10 w-24" />
          </CardFooter>
        </Card>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="container mx-auto p-4 md:p-8">
        <Alert variant="destructive">
          <AlertTitle>Failed to Load Quiz</AlertTitle>
          <AlertDescription>
            There was a problem generating the quiz for "{topic}". Please go back and try again.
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
      <div className="container mx-auto p-4 md:p-8">
        <Card className="text-center">
            <CardHeader>
                <div className="mx-auto w-fit rounded-full bg-green-100 p-4 dark:bg-green-900/50">
                    <PartyPopper className="h-12 w-12 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="font-headline text-4xl">Quiz Complete!</CardTitle>
                <CardDescription>You've successfully tested your knowledge on {topic}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-xl">Your Score:</p>
                <p className="text-6xl font-bold text-primary">{score} / {questions.length}</p>
                <Badge>+{score} Eco Points Earned!</Badge>
            </CardContent>
            <CardFooter className="flex-col gap-4">
                 <Button onClick={() => router.push('/student/resources')}>Back to Resources</Button>
                 <Button variant="link" onClick={() => window.location.reload()}>
                    <RotateCw className="mr-2 h-4 w-4" /> Try Again
                 </Button>
            </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-4xl">{topic}</CardTitle>
          <CardDescription>Question {currentQuestionIndex + 1} of {questions.length}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg font-semibold">{currentQuestion.question}</p>
          <RadioGroup 
            value={selectedAnswer ?? ''} 
            onValueChange={setSelectedAnswer}
            disabled={showResult}
          >
            {currentQuestion.options.map((option) => {
              const isCorrect = option === currentQuestion.correctAnswer;
              const isSelected = option === selectedAnswer;
              let indicatorColor = '';
              if (showResult) {
                if (isCorrect) indicatorColor = 'border-green-500 bg-green-100 dark:bg-green-900/50';
                else if (isSelected) indicatorColor = 'border-red-500 bg-red-100 dark:bg-red-900/50';
              }

              return (
                <div key={option} className={`flex items-center space-x-3 rounded-lg border p-4 transition-all ${indicatorColor}`}>
                    <RadioGroupItem value={option} id={option} />
                    <Label htmlFor={option} className="flex-1 cursor-pointer">{option}</Label>
                    {showResult && (isCorrect ? <CheckCircle className="h-5 w-5 text-green-600" /> : isSelected && <XCircle className="h-5 w-5 text-red-600" />)}
                </div>
              );
            })}
          </RadioGroup>
        </CardContent>
        <CardFooter>
          <Button onClick={handleNext} disabled={showResult}>
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
