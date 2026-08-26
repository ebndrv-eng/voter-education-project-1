import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import Icon from '@/components/ui/icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Question {
  q: string;
  options: string[];
  correct: number;
}

const QUESTIONS: Question[] = [
  {
    q: 'Со скольки лет гражданин РФ имеет право голосовать на выборах?',
    options: ['С 16 лет', 'С 18 лет', 'С 21 года', 'С 25 лет'],
    correct: 1,
  },
  {
    q: 'Что такое ДЭГ?',
    options: [
      'Дополнительный экзамен граждан',
      'Дистанционное электронное голосование',
      'Документ единого государства',
      'Декларация электронной гарантии',
    ],
    correct: 1,
  },
  {
    q: 'Сервис «Мобильный избиратель» позволяет:',
    options: [
      'Голосовать по телефону',
      'Проголосовать на удобном участке не по месту прописки',
      'Узнать результаты раньше всех',
      'Получить деньги за голос',
    ],
    correct: 1,
  },
  {
    q: 'Что делать, если в бюллетене вы ошиблись?',
    options: [
      'Зачеркнуть и поставить новую отметку',
      'Обратиться к члену комиссии за новым бюллетенем',
      'Порвать бюллетень',
      'Ничего, голос всё равно засчитают',
    ],
    correct: 1,
  },
  {
    q: 'Как распознать фейк о выборах?',
    options: [
      'Доверять любому видео в соцсетях',
      'Проверять информацию на официальных сайтах ЦИК',
      'Верить, если переслали друзья',
      'Голосовать так, как советуют блогеры',
    ],
    correct: 1,
  },
];

const QuizSection = () => {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [name, setName] = useState('');
  const [certName, setCertName] = useState('');
  const certRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const downloadCertificate = async () => {
    if (!certRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(certRef.current, {
        backgroundColor: '#0f0f17',
        scale: 2,
        useCORS: true,
      });
      const link = document.createElement('a');
      link.download = `Сертификат — ${certName}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === QUESTIONS[current].correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (current + 1 < QUESTIONS.length) {
        setCurrent((c) => c + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 900);
  };

  const reset = () => {
    setStarted(false);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setCertName('');
  };

  const today = new Date().toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section id="quiz" className="relative py-24 px-4">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-accent text-sm font-medium mb-4">
            🎮 Игры и тесты
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase">
            Насколько ты <span className="text-gradient">готов к выборам?</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            5 вопросов — и именной электронный сертификат твой
          </p>
        </div>

        <div className="gradient-border p-1">
          <div className="bg-card rounded-[calc(var(--radius)-1px)] p-8 md:p-12">
            {!started && !finished && (
              <div className="text-center animate-fade-up">
                <div className="text-6xl mb-6">🗳️</div>
                <p className="text-lg text-muted-foreground mb-8">
                  Проверь свои знания об избирательном процессе. Это займёт меньше минуты!
                </p>
                <Button
                  size="lg"
                  onClick={() => setStarted(true)}
                  className="text-lg h-14 px-10 rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity font-semibold"
                >
                  Начать тест
                  <Icon name="ArrowRight" className="ml-2" />
                </Button>
              </div>
            )}

            {started && !finished && (
              <div className="animate-fade-up" key={current}>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-muted-foreground font-medium">
                    Вопрос {current + 1} из {QUESTIONS.length}
                  </span>
                  <div className="flex gap-1.5">
                    {QUESTIONS.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 w-8 rounded-full transition-colors ${
                          i <= current ? 'bg-accent' : 'bg-muted'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold mb-8 min-h-[3.5rem]">
                  {QUESTIONS[current].q}
                </h3>
                <div className="grid gap-3">
                  {QUESTIONS[current].options.map((opt, idx) => {
                    const isCorrect = idx === QUESTIONS[current].correct;
                    const isSelected = idx === selected;
                    let style =
                      'border-border hover:border-accent hover:bg-secondary';
                    if (selected !== null) {
                      if (isCorrect) style = 'border-emerald-500 bg-emerald-500/15';
                      else if (isSelected) style = 'border-rose-500 bg-rose-500/15';
                      else style = 'border-border opacity-50';
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        className={`text-left p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${style}`}
                      >
                        <span className="flex-1">{opt}</span>
                        {selected !== null && isCorrect && (
                          <Icon name="Check" className="text-emerald-400" />
                        )}
                        {selected !== null && isSelected && !isCorrect && (
                          <Icon name="X" className="text-rose-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {finished && !certName && (
              <div className="text-center animate-fade-up">
                <div className="text-6xl mb-4">
                  {score >= 4 ? '🏆' : score >= 3 ? '👍' : '📚'}
                </div>
                <h3 className="text-3xl font-display font-bold uppercase mb-2">
                  {score} из {QUESTIONS.length}
                </h3>
                <p className="text-muted-foreground mb-8">
                  {score >= 4
                    ? 'Отлично! Ты готов уверенно идти на выборы.'
                    : score >= 3
                    ? 'Хороший результат! Загляни в раздел «Правовой минимум».'
                    : 'Есть над чем поработать — начни с раздела «Я голосую впервые».'}
                </p>
                <div className="max-w-sm mx-auto text-left mb-6">
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Введи имя для сертификата
                  </label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например: Анна Иванова"
                    className="h-12 rounded-xl bg-secondary border-border"
                  />
                </div>
                <Button
                  size="lg"
                  disabled={!name.trim()}
                  onClick={() => setCertName(name.trim())}
                  className="h-13 px-8 rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 font-semibold disabled:opacity-40"
                >
                  <Icon name="Award" className="mr-2" />
                  Получить сертификат
                </Button>
              </div>
            )}

            {certName && (
              <div className="animate-fade-up">
                <div
                  ref={certRef}
                  className="bg-mesh rounded-2xl border border-white/10 p-8 md:p-10 text-center relative overflow-hidden"
                >
                  <div className="absolute top-4 left-4 text-3xl opacity-40">🎖️</div>
                  <div className="absolute bottom-4 right-4 text-3xl opacity-40">⭐</div>
                  <p className="font-display uppercase tracking-[0.3em] text-accent text-sm mb-6">
                    Электронный сертификат
                  </p>
                  <p className="text-muted-foreground mb-2">подтверждает, что</p>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {certName}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    успешно прошёл(ла) тест «Насколько ты готов к выборам?»
                    <br />с результатом{' '}
                    <span className="text-foreground font-semibold">
                      {score} из {QUESTIONS.length}
                    </span>
                  </p>
                  <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground border-t border-white/10 pt-6 mt-6">
                    <span>📅 {today}</span>
                    <span>Проект «Учимся быть избирателями»</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 justify-center mt-8">
                  <Button
                    onClick={downloadCertificate}
                    disabled={downloading}
                    className="rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 font-semibold disabled:opacity-60"
                  >
                    <Icon name={downloading ? 'Loader2' : 'Download'} className={`mr-2 ${downloading ? 'animate-spin' : ''}`} size={18} />
                    {downloading ? 'Сохраняем…' : 'Скачать сертификат'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={reset}
                    className="rounded-full border-border"
                  >
                    <Icon name="RotateCcw" className="mr-2" size={18} />
                    Пройти заново
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;