// Home.tsx
import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonProgressBar,
  IonIcon,
  IonText,
  IonChip,
  IonAlert
} from '@ionic/react';
import {
  star,
  trophy,
  play,
  close,
  checkmark,
  time,
  help
} from 'ionicons/icons';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

interface Question {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  all_answers: string[];
  category: string;
  difficulty: string;
}

type QuizState = 'welcome' | 'category' | 'playing' | 'results';

const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const [quizState, setQuizState] = useState<QuizState>('welcome');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showError, setShowError] = useState(false);

  const categories = [
    { id: 9, name: 'General Knowledge', icon: '💡', color: 'primary' },
    { id: 18, name: 'Science & Computers', icon: '🔬', color: 'success' },
    { id: 23, name: 'History', icon: '📜', color: 'warning' },
    { id: 21, name: 'Sports', icon: '⚽', color: 'danger' },
    { id: 12, name: 'Music & Entertainment', icon: '🎵', color: 'tertiary' },
  ];

  const shuffleArray = (array: any[]) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const fetchQuestions = async (categoryId: number) => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `https://opentdb.com/api.php?amount=10&category=${categoryId}&type=multiple&encode=url3986`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const formattedQuestions = data.results.map((q: any) => ({
          ...q,
          question: decodeURIComponent(q.question),
          correct_answer: decodeURIComponent(q.correct_answer),
          incorrect_answers: q.incorrect_answers.map((a: string) => decodeURIComponent(a)),
          all_answers: shuffleArray([
            decodeURIComponent(q.correct_answer),
            ...q.incorrect_answers.map((a: string) => decodeURIComponent(a))
          ])
        }));
        setQuestions(formattedQuestions);
        setQuizState('playing');
        setCurrentQuestion(0);
        setScore(0);
      } else {
        setShowError(true);
      }
    } catch (error) {
      setShowError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer) return;

    setSelectedAnswer(answer);
    const isCorrect = answer === questions[currentQuestion].correct_answer;

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        setQuizState('results');
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setQuizState('welcome');
    setQuestions([]);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
  };

  const getPerformanceMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return { message: "Outstanding! 🎉", color: "success" };
    if (percentage >= 70) return { message: "Great Job! 👍", color: "primary" };
    if (percentage >= 50) return { message: "Good Effort! 😊", color: "warning" };
    return { message: "Keep Practicing! 💪", color: "medium" };
  };

  const handleLogout = async () => {
    await logout();
  };

  const renderWelcomeScreen = () => (
    <div className="welcome-screen">
      <div className="quiz-header">
        <IonIcon icon={trophy} className="header-icon" />
        <h2>Trivia Challenge</h2>
        <p>Test your knowledge with fun quizzes!</p>
      </div>

      <IonCard className="welcome-card">
        <IonCardContent>
          <div className="feature-list">
            <IonItem lines="none">
              <IonIcon icon={star} slot="start" color="warning" />
              <IonLabel>10 Questions per Quiz</IonLabel>
            </IonItem>
            <IonItem lines="none">
              <IonIcon icon={time} slot="start" color="primary" />
              <IonLabel>Multiple Categories</IonLabel>
            </IonItem>
            <IonItem lines="none">
              <IonIcon icon={help} slot="start" color="success" />
              <IonLabel>Instant Feedback</IonLabel>
            </IonItem>
          </div>

          <IonButton
            expand="block"
            size="large"
            onClick={() => setQuizState('category')}
            className="start-button"
          >
            <IonIcon icon={play} slot="start" />
            Start Quiz
          </IonButton>
        </IonCardContent>
      </IonCard>

      <div className="user-info">
        <IonChip color="medium">
          <IonLabel>Logged in as: {user?.phoneNumber}</IonLabel>
        </IonChip>
      </div>
    </div>
  );

  const renderCategoryScreen = () => (
    <div className="category-screen">
      <div className="quiz-header">
        <h2>Choose Category</h2>
        <p>Select your favorite topic</p>
      </div>

      <IonGrid>
        <IonRow>
          {categories.map((category) => (
            <IonCol size="6" key={category.id}>
              <IonCard
                className="category-card"
                button
                disabled={isLoading}
                onClick={() => fetchQuestions(category.id)}
              >
                <IonCardContent>
                  <div className={`category-icon ${category.color}`}>
                    {category.icon}
                  </div>
                  <IonText>
                    <p className="category-name">{category.name}</p>
                  </IonText>
                </IonCardContent>
              </IonCard>
            </IonCol>
          ))}
        </IonRow>
      </IonGrid>

      <IonButton
        fill="clear"
        onClick={() => setQuizState('welcome')}
        disabled={isLoading}
      >
        Back
      </IonButton>
    </div>
  );

  const renderQuizScreen = () => {
    if (!questions.length || !questions[currentQuestion]) return null;

    const question = questions[currentQuestion];
    const progress = (currentQuestion / questions.length);

    return (
      <div className="quiz-screen">
        <div className="quiz-progress">
          <IonProgressBar value={progress} color="primary" />
          <div className="progress-text">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <IonChip color="primary">
              <IonIcon icon={star} />
              <IonLabel>{score}</IonLabel>
            </IonChip>
          </div>
        </div>

        <IonCard className="question-card">
          <IonCardContent>
            <div className="question-meta">
              <IonChip color="medium">
                <IonLabel>{question.category}</IonLabel>
              </IonChip>
              <IonChip color="warning">
                <IonLabel>{question.difficulty}</IonLabel>
              </IonChip>
            </div>

            <h3 className="question-text">{question.question}</h3>

            <div className="answers-grid">
              {question.all_answers.map((answer, index) => {
                let buttonColor: any = 'light';
                let icon = null;

                if (selectedAnswer) {
                  if (answer === question.correct_answer) {
                    buttonColor = 'success';
                    icon = <IonIcon icon={checkmark} />;
                  } else if (answer === selectedAnswer && answer !== question.correct_answer) {
                    buttonColor = 'danger';
                    icon = <IonIcon icon={close} />;
                  }
                }

                return (
                  <IonButton
                    key={index}
                    expand="block"
                    color={buttonColor}
                    onClick={() => handleAnswerSelect(answer)}
                    disabled={!!selectedAnswer}
                    className="answer-button"
                  >
                    {icon}
                    {answer}
                  </IonButton>
                );
              })}
            </div>
          </IonCardContent>
        </IonCard>
      </div>
    );
  };
  const renderResultsScreen = () => {
    const performance = getPerformanceMessage();

    return (
      <div className="results-screen">
        <div className="quiz-header">
          <div className={`results-icon ${performance.color}`}>
            {performance.message.includes('🎉') && '🏆'}
            {performance.message.includes('👍') && '⭐'}
            {performance.message.includes('😊') && '🙂'}
            {performance.message.includes('💪') && '💪'}
          </div>
          <h2>Quiz Complete!</h2>
          <p>{performance.message}</p>
        </div>

        <IonCard className="results-card">
          <IonCardContent>
            <div className="score-display">
              <div className="score-circle">
                <span className="score-number">{score}</span>
                <span className="score-total">/ {questions.length}</span>
              </div>
              <p className="score-percentage">
                {Math.round((score / questions.length) * 100)}%
              </p>
            </div>

            <IonGrid>
              <IonRow>
                <IonCol>
                  <IonButton
                    expand="block"
                    fill="solid"
                    onClick={resetQuiz}
                    className="action-button"
                  >
                    Play Again
                  </IonButton>
                </IonCol>
                <IonCol>
                  <IonButton
                    expand="block"
                    fill="outline"
                    onClick={() => setQuizState('category')}
                    className="action-button"
                  >
                    New Category
                  </IonButton>
                </IonCol>
              </IonRow>
            </IonGrid>
          </IonCardContent>
        </IonCard>
      </div>
    );
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            {quizState === 'welcome' ? 'Home' :
              quizState === 'category' ? 'Categories' :
                quizState === 'playing' ? 'Quiz' : 'Results'}
          </IonTitle>
          <IonButton
            slot="end"
            fill="clear"
            onClick={handleLogout}
            size="small"
          >
            Logout
          </IonButton>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="quiz-container">
          {quizState === 'welcome' && renderWelcomeScreen()}
          {quizState === 'category' && renderCategoryScreen()}
          {quizState === 'playing' && renderQuizScreen()}
          {quizState === 'results' && renderResultsScreen()}
        </div>

        <IonAlert
          isOpen={showError}
          onDidDismiss={() => setShowError(false)}
          header="Error"
          message="Failed to load questions. Please check your connection and try again."
          buttons={['OK']}
        />

        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner">
              <IonIcon icon={help} className="spinning" />
              <p>Loading questions...</p>
            </div>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Home;