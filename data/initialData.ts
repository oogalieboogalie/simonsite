import { AboutData, BlogPost, Project } from '../types';

export const INITIAL_ABOUT_DATA: AboutData = {
  name: "SiMon",
  headline: "Piszę Historie, Które Nie Dadzą Ci Spać.",
  tagline: "Specjalizuję się w dramatach kryminalnych i thrillerach psychologicznych.",
  bio: "Za dnia jestem gawędziarzem. Nocą eksploruję labirynty ludzkiego umysłu, tworząc zawiłe intrygi, w których każda postać ma sekret, a każdy cień kryje wskazówkę. Moją pasją jest budowanie światów pełnych napięcia, które zmuszają czytelników do kwestionowania wszystkiego, co wydaje im się, że wiedzą.",
  socialLinks: [
    { id: '1', platform: 'Twitter', url: '#' },
    { id: '2', platform: 'LinkedIn', url: '#' },
    { id: '3', platform: 'GitHub', url: '#' },
    { id: '4', platform: 'Instagram', url: '#' },
  ],
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Akta Sprawy: Karmazynowy Szyfr',
    description: 'Scenariusz noweli do interaktywnego doświadczenia, w którym publiczność rozszyfrowuje wskazówki, by schwytać seryjnego mordercę.',
    imageUrl: 'https://picsum.photos/seed/noir1/600/400',
    tags: ['Scenariusz', 'Interaktywna Fikcja', 'Tajemnica'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
  {
    id: '2',
    title: 'Studium Postaci: Detektyw Harding',
    description: 'Głęboka analiza psychiki wypalonego detektywa na potrzeby nadchodzącego pilota serialu telewizyjnego.',
    imageUrl: 'https://picsum.photos/seed/detective/600/400',
    tags: ['Rozwój Postaci', 'Pilot TV', 'Noir'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
  {
    id: '3',
    title: 'Zarys Fabuły: Echa Przeszłości',
    description: 'Zaskakująca fabuła filmu fabularnego, w którym nierozwiązana sprawa z lat 80. nawiedza współczesną rodzinę.',
    imageUrl: 'https://picsum.photos/seed/mystery/600/400',
    tags: ['Film Fabularny', 'Thriller', 'Fabuła'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
    {
    id: '4',
    title: 'Światotwórstwo: Neonowe Doki',
    description: 'Koncepcja i historia ociekającego deszczem, futurystycznego miasta, które służy jako tło dla nowej serii powieści.',
    imageUrl: 'https://picsum.photos/seed/cityscape/600/400',
    tags: ['Powieść', 'Światotwórstwo', 'Sci-Fi Noir'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Anatomia Idealnego Zwrotu Akcji',
    featuredImageUrl: 'https://picsum.photos/seed/crime/800/400',
    publishDate: '12 Paź, 2025',
    readTime: 6,
    excerpt: 'Świetny zwrot akcji to nie tylko niespodzianka; to nieuchronność, której publiczność nigdy się nie spodziewała. Przeanalizujmy mechanikę mylenia tropów, zapowiedzi i sztukę odkrywania prawdy.',
    content: `
      <h2>Więcej niż Niespodzianka</h2>
      <p>Każdy może napisać zaskakujące zakończenie. Złoczyńca jest dawno zaginionym bratem bohatera. To wszystko było snem. Wyzwaniem jest stworzenie zwrotu akcji, który po namyśle wydaje się zasłużony i nieunikniony. Powinien on na nowo zinterpretować całą historię, sprawiając, że publiczność natychmiast zechce zacząć od nowa, by dostrzec wskazówki, które przegapiła.</p>
      <h3>Filary Wielkiego Zwrotu Akcji:</h3>
      <ul>
        <li><strong>Zapowiedź:</strong> Subtelne wskazówki muszą być zasiane w całej narracji. Nie powinny być oczywiste, ale muszą być obecne.</li>
        <li><strong>Mylenie tropów:</strong> Poprowadź założenia publiczności w złym kierunku. Spraw, by byli pewni fałszywego wniosku. Najskuteczniejsze fałszywe tropy to postacie lub wątki fabularne, które wydają się niezwykle ważne, ale ostatecznie odwracają uwagę od prawdziwej prawdy.</li>
        <li><strong>Odkrycie:</strong> Moment, w którym prawda wychodzi na jaw. Musi być dostarczony z impetem, odpowiadać na nurtujące pytania i stawiać nowe, głębsze.</li>
      </ul>
      <p>Udany zwrot akcji nie tylko szokuje; zaspokaja głębsze pragnienie narracyjnego porządku i objawienia, nawet w świecie chaosu.</p>
    `,
  },
  {
    id: '2',
    title: 'Budowanie Napięcia: Narzędziownik Pisarza',
    featuredImageUrl: 'https://picsum.photos/seed/shadow/800/400',
    publishDate: '28 Wrz, 2025',
    readTime: 4,
    excerpt: 'Napięcie nie polega na tym, co się dzieje; polega na tym, co może się wydarzyć. To przepaść między oczekiwaniem a wynikiem. Oto kilka narzędzi, których używam, by rozciągnąć to napięcie do granic możliwości.',
    content: `
      <h2>Sztuka Napięcia</h2>
      <p>Alfred Hitchcock słynnie rozróżnił niespodziankę od napięcia. Niespodzianka to bomba, która nagle wybucha. Napięcie to pokazanie publiczności bomby pod stołem i pozwolenie im obserwować, jak postacie prowadzą normalną rozmowę, nieświadome swojego zbliżającego się losu.</p>
      <h3>Techniki Budowania Napięcia:</h3>
      <ul>
        <li><strong>Ironia dramatyczna:</strong> Pozwól publiczności wiedzieć więcej niż postacie. Wiedza czytelnika o niebezpieczeństwie tworzy potężne poczucie bezradności i oczekiwania.</li>
        <li><strong>Tykający zegar:</strong> Wprowadź ostateczny termin. Bohater musi znaleźć antidotum, rozbroić bombę lub odkryć prawdę, zanim skończy się czas.</li>
        <li><strong>Tempo:</strong> Używaj krótkich, zwięzłych zdań, aby przyspieszyć akcję. I odwrotnie, używaj długich, opisowych fragmentów, aby spowolnić czas, zmuszając czytelnika do dłuższego przebywania w chwili grozy.</li>
      </ul>
      <p>Opanowanie napięcia polega na kontrolowaniu przepływu informacji i igraniu z emocjami publiczności, czyniąc ich aktywnymi uczestnikami rozwijającego się dramatu.</p>
    `,
  },
  {
    id: '3',
    title: 'Tworzenie Zapamiętywalnego Antagonisty',
    featuredImageUrl: 'https://picsum.photos/seed/villain/800/400',
    publishDate: '15 Wrz, 2025',
    readTime: 5,
    excerpt: 'Twój bohater jest tak dobry, jak jego przeciwnik. Płaski, generyczny antagonista prowadzi do nudnej historii. Przekonujący złoczyńca jest bohaterem własnej historii, z motywacjami, które są zrozumiałe, jeśli nie usprawiedliwione.',
    content: `
      <h2>Bohater Własnej Historii</h2>
      <p>Najbardziej przekonujący złoczyńcy nie postrzegają siebie jako złych. Wierzą, że ich działania są uzasadnione, konieczne, a nawet słuszne. Ich światopogląd jest wewnętrznie spójny, nawet jeśli jest moralnie wypaczony z naszej perspektywy.</p>
      <h3>Tworzenie Lepszego Złoczyńcy:</h3>
      <ul>
        <li><strong>Daj im rację:</strong> Argumentacja dobrego złoczyńcy powinna zawierać ziarno prawdy. Powinna sprawić, że czytelnik i bohater zakwestionują własne przekonania.</li>
        <li><strong>Uczyń ich proaktywnymi:</strong> Złoczyńca powinien napędzać fabułę. To oni mają plan, to oni tworzą centralny konflikt, na który bohater musi reagować.</li>
        <li><strong>Stwórz połączenie:</strong> Antagonista powinien być mrocznym odbiciem protagonisty. Mogą dzielić podobną przeszłość, cel lub metodologię, zmuszając bohatera do konfrontacji z własnym potencjałem do czynienia zła.</li>
      </ul>
      <p>Dobrze napisany antagonista podnosi stawkę, pogłębia temat i tworzy konflikt, który rezonuje długo po przewróceniu ostatniej strony.</p>
    `,
  },
];
