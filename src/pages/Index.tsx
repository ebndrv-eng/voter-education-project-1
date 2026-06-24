import { useState } from 'react';
import Icon from '@/components/ui/icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import QuizSection from '@/components/QuizSection';

const HERO_IMG =
  'https://cdn.poehali.dev/projects/46abb475-5e01-4279-b9f0-fe65943919c3/files/1a4c3f1a-87cb-4234-b31c-93b0a49bf5c9.jpg';

const LOGO_GERB =
  'https://cdn.poehali.dev/projects/46abb475-5e01-4279-b9f0-fe65943919c3/bucket/74f69986-7aab-4027-9847-9d2b8234efd0.jpg';
const LOGO_CBS =
  'https://cdn.poehali.dev/projects/46abb475-5e01-4279-b9f0-fe65943919c3/bucket/b5237874-e0fd-4d83-b694-86219354e8bf.jpg';
const LOGO_PUSHKIN =
  'https://cdn.poehali.dev/projects/46abb475-5e01-4279-b9f0-fe65943919c3/bucket/9a531e82-4d62-4785-a7b1-55549647b579.jpg';

const NAV = [
  { id: 'hero', label: 'Главная' },
  { id: 'first', label: 'Я голосую впервые' },
  { id: 'law', label: 'Правовой минимум' },
  { id: 'quiz', label: 'Игры и тесты' },
  { id: 'faq', label: 'Вопросы и ответы' },
  { id: 'contacts', label: 'Контакты' },
];

const STEPS = [
  { icon: 'UserCheck', title: 'Возьми паспорт', text: 'Без документа на участок не пустят. Проверь срок действия заранее.' },
  { icon: 'MapPin', title: 'Найди свой участок', text: 'Адрес — на сайте ЦИК или через сервис «Мобильный избиратель».' },
  { icon: 'ClipboardList', title: 'Получи бюллетень', text: 'Назови ФИО, распишись в списке избирателей и получи бюллетень.' },
  { icon: 'PenLine', title: 'Сделай выбор', text: 'В кабинке поставь один знак напротив выбранного кандидата.' },
  { icon: 'Vote', title: 'Опусти бюллетень', text: 'Помести его в урну или КОИБ. Готово — твой голос учтён!' },
];

const LAW_CARDS = [
  { emoji: '📜', title: 'Статья 32 Конституции', text: 'Граждане РФ имеют право избирать и быть избранными в органы власти. Это твоё базовое политическое право.' },
  { emoji: '🔒', title: 'Тайна голосования', text: 'Никто не вправе требовать раскрыть, за кого ты проголосовал. Выбор всегда остаётся анонимным.' },
  { emoji: '📱', title: 'ДЭГ', text: 'Дистанционное электронное голосование — возможность проголосовать онлайн через портал, не выходя из дома.' },
  { emoji: '🚶', title: 'Мобильный избиратель', text: 'Прикрепись к удобному участку, даже если находишься не по месту прописки. Подай заявление заранее.' },
];

const FAQ = [
  { q: 'Мне 17 лет, могу ли я проголосовать?', a: 'Право голоса наступает с 18 лет. Но уже сейчас стоит изучить процесс — чтобы в день своего первого голосования действовать уверенно.' },
  { q: 'Что взять с собой на участок?', a: 'Только паспорт гражданина РФ. Если ты прикрепился через «Мобильный избиратель» — больше ничего не нужно.' },
  { q: 'Можно ли проголосовать онлайн?', a: 'Да, через систему ДЭГ — если в твоём регионе доступно дистанционное электронное голосование. Заявление подаётся заранее на Госуслугах.' },
  { q: 'Как отличить фейк о выборах от правды?', a: 'Проверяй информацию только на официальных источниках — сайтах ЦИК и региональных избиркомов. Не доверяй анонимным рассылкам и роликам без источника.' },
  { q: 'Мой голос вообще что-то решает?', a: 'Да. Итог складывается из миллионов голосов, и каждый влияет на результат. Пассивность — это тоже выбор, только за тебя его делают другие.' },
];

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [askQuestion, setAskQuestion] = useState('');
  const [askSent, setAskSent] = useState(false);

  const handleAskSubmit = () => {
    if (!askQuestion.trim()) return;
    window.location.href = `mailto:elabuga.cbs@tatar.ru?subject=${encodeURIComponent('Анонимный вопрос эксперту')}&body=${encodeURIComponent(askQuestion)}`;
    setAskSent(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ORG INFO BAR */}
      <div className="bg-[#2a0e1e] border-b border-white/10 text-white/90">
        <div className="container py-4">
          <div className="flex flex-col lg:flex-row items-center gap-5">
            <div className="flex items-center gap-3 shrink-0">
              <div className="bg-white/10 rounded-xl p-1">
                <img src={LOGO_GERB} alt="Герб Елабуги" className="h-14 w-auto object-contain" />
              </div>
              <div className="bg-white/10 rounded-xl p-1">
                <img src={LOGO_CBS} alt="ЦБС Елабуга" className="h-12 w-auto object-contain" />
              </div>
              <div className="bg-white/10 rounded-xl p-1">
                <img src={LOGO_PUSHKIN} alt="Центральная библиотека им. А.С. Пушкина" className="h-14 w-auto object-contain" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <h2 className="font-display uppercase text-sm md:text-base font-bold leading-tight text-white">
                МБУ «Централизованная библиотечная система Елабужского муниципального района»
              </h2>
              <p className="text-xs md:text-sm font-semibold text-purple-300">
                Центральная библиотека имени А. С. Пушкина
              </p>
            </div>
            <div className="flex flex-col gap-1 text-xs md:text-[13px] text-white/70 shrink-0 lg:text-right">
              <a href="tel:+78555778326" className="flex items-center gap-2 lg:justify-end hover:text-[#a855f7] transition-colors">
                <Icon name="Phone" size={14} /> (85557) 7-83-26
              </a>
              <a href="mailto:elabuga.cbs@tatar.ru" className="flex items-center gap-2 lg:justify-end hover:text-[#a855f7] transition-colors">
                <Icon name="Mail" size={14} /> elabuga.cbs@tatar.ru
              </a>
              <a href="http://kitap.tatar.ru/ru/site/42317037a/" target="_blank" rel="noreferrer" className="flex items-center gap-2 lg:justify-end hover:text-[#a855f7] transition-colors">
                <Icon name="Globe" size={14} /> kitap.tatar.ru
              </a>
              <span className="flex items-center gap-2 lg:justify-end">
                <Icon name="MapPin" size={14} /> 423600 РТ, г. Елабуга, ул. Казанская, 15
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* NAV */}
      <header className="sticky top-0 inset-x-0 z-50">
        <div className="container">
          <nav className="glass mt-4 rounded-2xl px-5 py-3 flex items-center justify-between">
            <button
              onClick={() => scrollTo('hero')}
              className="flex items-center gap-2 font-display font-bold uppercase tracking-wide"
            >
              <span className="text-2xl">🗳️</span>
              <span className="hidden sm:inline text-gradient">Избиратель</span>
            </button>
            <div className="hidden lg:flex items-center gap-1">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => scrollTo(n.id)}
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                >
                  {n.label}
                </button>
              ))}
            </div>
            <Button
              onClick={() => scrollTo('quiz')}
              className="hidden lg:flex rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 font-semibold"
            >
              Пройти тест
            </Button>
            <button
              className="lg:hidden p-2"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? 'X' : 'Menu'} />
            </button>
          </nav>
          {menuOpen && (
            <div className="glass lg:hidden mt-2 rounded-2xl p-3 animate-fade-up">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => {
                    scrollTo(n.id);
                    setMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 rounded-xl hover:bg-secondary transition-colors"
                >
                  {n.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="relative bg-mesh pt-20 pb-24 px-4">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
        <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Образовательный проект для молодёжи
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold uppercase leading-[0.95]">
              Учимся быть <span className="text-gradient">избирателями</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mt-6 max-w-lg">
              Не откладывай своё будущее — учись быть избирателем уже сегодня.
              Всё об избирательном процессе за 5–10 минут.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Button
                size="lg"
                onClick={() => scrollTo('quiz')}
                className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 font-semibold"
              >
                Пройти тест и получить сертификат
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo('first')}
                className="h-14 px-8 text-lg rounded-full border-border glass"
              >
                <Icon name="Play" className="mr-2" size={18} />
                Как голосовать
              </Button>
            </div>
            <div className="flex gap-8 mt-12">
              {[
                ['5 мин', 'до полной готовности'],
                ['100%', 'достоверно'],
                ['18+', 'твой голос важен'],
              ].map(([n, l]) => (
                <div key={n}>
                  <div className="font-display text-3xl font-bold text-gradient">{n}</div>
                  <div className="text-sm text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/40 to-accent/40 rounded-[2.5rem] blur-2xl" />
            <img
              src={HERO_IMG}
              alt="Учимся быть избирателями"
              className="relative rounded-[2rem] w-full animate-float-slow border border-white/10"
            />
          </div>
        </div>
      </section>

      {/* FIRST TIME */}
      <section id="first" className="py-24 px-4">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-accent text-sm font-medium mb-4">
              🚀 Я голосую впервые
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase">
              Путь избирателя — <span className="text-gradient">5 шагов</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">
              От входа на участок до опускания бюллетеня. Всё, что нужно знать на твоих первых выборах.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {STEPS.map((s, i) => (
              <div
                key={s.title}
                className="group gradient-border p-1 animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="bg-card rounded-[calc(var(--radius)-1px)] p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Icon name={s.icon} className="text-white" size={22} />
                    </div>
                    <span className="font-display text-4xl font-bold text-muted/40">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* LAW */}
      <section id="law" className="py-24 px-4 bg-mesh">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-accent text-sm font-medium mb-4">
              ⚖️ Правовой минимум
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase">
              Закон <span className="text-gradient">простыми словами</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {LAW_CARDS.map((c, i) => (
              <div
                key={c.title}
                className="glass rounded-2xl p-7 hover:-translate-y-1 transition-transform animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{c.emoji}</div>
                <h3 className="font-display text-xl font-semibold uppercase mb-2">{c.title}</h3>
                <p className="text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUIZ */}
      <QuizSection />

      {/* FAQ */}
      <section id="faq" className="py-24 px-4 bg-mesh">
        <div className="container max-w-3xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-accent text-sm font-medium mb-4">
              💬 Вопросы и ответы
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase">
              Частые <span className="text-gradient">вопросы</span>
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQ.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass rounded-2xl px-6 border-none"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CONTACTS */}
      <section id="contacts" className="py-24 px-4">
        <div className="container">
          <div className="gradient-border p-1">
            <div className="bg-card rounded-[calc(var(--radius)-1px)] p-10 md:p-16 text-center relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/30 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="font-display text-4xl md:text-6xl font-bold uppercase mb-4">
                  Остались <span className="text-gradient">вопросы?</span>
                </h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                  Задай анонимный вопрос в рубрике «Спроси эксперта». Ответы готовят
                  специалисты библиотеки.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    onClick={() => { setAskOpen(true); setAskSent(false); setAskQuestion(''); }}
                    className="h-13 px-7 rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 font-semibold"
                  >
                    <Icon name="MessageCircle" className="mr-2" size={18} />
                    Спросить эксперта
                  </Button>
                  <Button
                    variant="outline"
                    className="h-13 px-7 rounded-full border-border glass"
                    onClick={() => window.open('https://vk.com/biblioteki_elabugi?ysclid=mqqgl9jrxv277975968', '_blank')}
                  >
                    <Icon name="Send" className="mr-2" size={18} />
                    Мы в VK
                  </Button>
                  <Button
                    variant="outline"
                    className="h-13 px-7 rounded-full border-border glass"
                    onClick={() => window.open('https://web.max.ru/-69844069883923', '_blank')}
                  >
                    <Icon name="MessageSquare" className="mr-2" size={18} />
                    Мессенджер МАХ
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ASK EXPERT DIALOG */}
      <Dialog open={askOpen} onOpenChange={setAskOpen}>
        <DialogContent className="bg-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl uppercase">
              {askSent ? '✅ Вопрос отправлен!' : '💬 Спросить эксперта'}
            </DialogTitle>
          </DialogHeader>
          {!askSent ? (
            <div className="space-y-4 pt-2">
              <p className="text-muted-foreground text-sm">
                Задай любой вопрос об избирательном процессе — специалисты библиотеки ответят анонимно.
              </p>
              <Textarea
                value={askQuestion}
                onChange={(e) => setAskQuestion(e.target.value)}
                placeholder="Напиши свой вопрос здесь..."
                className="min-h-[120px] bg-secondary border-border rounded-xl resize-none"
              />
              <div className="flex gap-3">
                <Button
                  onClick={handleAskSubmit}
                  disabled={!askQuestion.trim()}
                  className="flex-1 rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 font-semibold disabled:opacity-40"
                >
                  <Icon name="Send" className="mr-2" size={16} />
                  Отправить
                </Button>
                <Button variant="outline" onClick={() => setAskOpen(false)} className="rounded-full border-border">
                  Отмена
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-4 space-y-4">
              <p className="text-muted-foreground">
                Откроется ваш почтовый клиент с готовым письмом. Отправьте его — и эксперт ответит в ближайшее время.
              </p>
              <Button onClick={() => setAskOpen(false)} className="rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 font-semibold">
                Закрыть
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 px-4">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-display font-bold uppercase">
            <span className="text-xl">🗳️</span>
            <span className="text-gradient">Учимся быть избирателями</span>
          </div>
          <p>«Не откладывай своё будущее — учись быть избирателем уже сегодня»</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;