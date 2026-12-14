import type { Locale } from "@/lib/locale";

const id = "-SXlGGOwBUg";
export const christmasFilm = {
  slug: "christmas-is-for-us-all",
  id,
  title: "Christmas Is for Us All",
  version: "Cinematic Version",
  cover: `/api/yt-thumb/${id}`,
  watch: `https://www.youtube.com/watch?v=${id}`,
  embed: `https://www.youtube-nocookie.com/embed/${id}`,
  languages: "English · Español · Deutsch · Polski",
  description: "A Christmas greeting from Rom Lee in English, Spanish, German and Polish. Watch Christmas Is for Us All (Cinematic Version) and read our message of thanks.",
};

export const christmasVideoSchema = {
  "@type": "VideoObject",
  "@id": `https://www.romleemusic.com/blog/${christmasFilm.slug}#video`,
  name: `${christmasFilm.title} (${christmasFilm.version})`,
  description: christmasFilm.description,
  thumbnailUrl: `https://www.romleemusic.com${christmasFilm.cover}`,
  embedUrl: christmasFilm.embed,
  url: christmasFilm.watch,
  uploadDate: "2026-12-12T01:11:23+00:00",
  duration: "PT4M21S",
  inLanguage: ["en", "es", "de", "pl"],
  author: { "@type": "Person", name: "Rom Lee" },
};

export const wishes = [
  { lang: "en", text: "We wish you a Christmas filled with love, joy and peace." },
  { lang: "es", text: "Les deseamos una Navidad llena de amor, alegría y paz." },
  { lang: "de", text: "Wir wünschen Ihnen ein Weihnachtsfest voller Liebe, Freude und Frieden." },
  { lang: "pl", text: "Życzymy Wam Świąt pełnych miłości, radości i pokoju." },
];

export const christmasStory = {
  de: {
    title: "Weihnachten ist für alle da",
    dateLabel: "14. Dezember 2026",
    excerpt: "Alle geprüften Weihnachtsvideos kommen zusammen auf rund 4,7 Millionen Aufrufe allein auf YouTube. Mit unserem Weihnachtsgruß in vier Sprachen sagen wir Danke.",
    greeting: "Wir wünschen Ihnen und Ihren Lieben ein friedliches und glückliches Weihnachtsfest.",
    read: "Unser Weihnachtsgruß",
    watch: "Auf YouTube ansehen",
    count: "Rund 4,7 Millionen Aufrufe allein auf YouTube",
    paragraphs: [
      "Liebe Freunde unserer Musik, wo auch immer auf der Welt Sie zu Hause sind, wir wünschen Ihnen von Herzen ein liebevolles und friedliches Weihnachtsfest. Mögen schon die Vorbereitungen in Ruhe gelingen und Ihnen Zeit für die Menschen lassen, die Ihnen am Herzen liegen.",
      "In unserem neuen Weihnachtsvideo „Christmas Is for Us All“ reichen sich Kinder die Hände und tanzen um den Weihnachtsbaum. Von Johannesburg über Havanna und Warschau bis nach Palma de Mallorca wechseln die Schauplätze. Die Freude auf den Gesichtern der Kinder ist überall dieselbe.",
      "Wir singen auf Englisch, Spanisch, Deutsch und Polnisch. So können Menschen in vielen Teilen der Welt die Worte verstehen. Und wer keine dieser vier Sprachen spricht, versteht vielleicht schon die ausgestreckte Hand. Genau davon erzählt unser Lied. Weihnachten ist das Fest der Liebe, und jeder gehört dazu.",
      "Bis zum 14. Dezember haben alle geprüften Weihnachtsvideos zusammen 4,67 Millionen Aufrufe auf YouTube erreicht. „Christmas Is for Us All“ geht mit seinen verschiedenen Fassungen auf zweieinhalb Millionen Aufrufe zu. Auch die Dance-Version und unser Album „Christmas For You and Me“ finden großen Anklang.",
      "Mit den Streams und Downloads auf den anderen Plattformen, darunter Spotify, kommen wir bereits auf über 4,7 Millionen. Bestimmt werden wir mit unserem Weihnachtsalbum und all unseren Weihnachtsvideos zusammen noch vor Weihnachten die Fünf-Millionen-Marke erreichen.",
      "Vielleicht läuft eines unserer Lieder gerade bei Ihnen zu Hause, während Sie den Baum schmücken. Vielleicht schicken Sie es jemandem, den Sie in diesem Jahr nicht in die Arme schließen können. Dass unsere Musik in solchen Momenten dabei sein darf, ist für uns das schönste Geschenk. Dafür danken wir Ihnen allen von Herzen.",
    ],
  },
  en: {
    title: "Christmas is for everyone",
    dateLabel: "14 December 2026",
    excerpt: "The Christmas videos we checked have reached around 4.7 million views on YouTube alone. Our Christmas greeting in four languages is our way of saying thank you.",
    greeting: "We wish you and your loved ones a peaceful, joyful Christmas.",
    read: "Our Christmas message",
    watch: "Watch on YouTube",
    count: "Around 4.7 million views on YouTube alone",
    paragraphs: [
      "Dear friends, wherever in the world you call home, we wish you a Christmas filled with love and peace. May the days of preparation bring you joy and leave you time for the people you love.",
      "In our new Christmas video, “Christmas Is for Us All”, children join hands and dance around the Christmas tree. The scenery changes as we travel from Johannesburg to Havana, Warsaw and Palma de Mallorca. The joy on the children’s faces is the same everywhere.",
      "We sing in English, Spanish, German and Polish so that people in many parts of the world can understand the words. Even if you speak none of those languages, you know what it means when someone reaches out a hand. That’s what this song is about. Christmas is a celebration of love, and everyone belongs.",
      "By 14 December, the Christmas videos we checked had a combined 4.67 million views on YouTube. The different versions of “Christmas Is for Us All” are approaching two and a half million views between them. The dance version and our album “Christmas For You and Me” have also found a wonderful audience.",
      "Including streams and downloads on other platforms such as Spotify, the total is already over 4.7 million. We’re sure our Christmas album and all our Christmas videos together will pass the five million mark before Christmas.",
      "Perhaps one of our songs is playing while you decorate the tree. Perhaps you’re sending it to someone you won’t be able to hug this year. Getting to share those moments with you is the best gift we could ask for. Thank you, from the bottom of our hearts.",
    ],
  },
  es: {
    title: "La Navidad es para todos",
    dateLabel: "14 de diciembre de 2026",
    excerpt: "Los vídeos navideños que hemos revisado suman cerca de 4,7 millones de visualizaciones solo en YouTube. Con este saludo en cuatro idiomas queremos darles las gracias.",
    greeting: "Les deseamos a ustedes y a sus seres queridos una Navidad feliz y llena de paz.",
    read: "Nuestro saludo navideño",
    watch: "Ver en YouTube",
    count: "Cerca de 4,7 millones de visualizaciones solo en YouTube",
    paragraphs: [
      "Queridos amigos, vivan donde vivan, les deseamos de corazón una Navidad llena de amor y de paz. Que disfruten de los preparativos con calma y que tengan tiempo para las personas que más quieren.",
      "En nuestro nuevo vídeo navideño, «Christmas Is for Us All», los niños se dan la mano y bailan alrededor del árbol de Navidad. De Johannesburgo a La Habana, de Varsovia a Palma de Mallorca, cambia el paisaje. La alegría en la cara de los niños es la misma en todas partes.",
      "Cantamos en inglés, español, alemán y polaco para que en muchos lugares del mundo se entienda la letra. Incluso quien no hable ninguno de esos idiomas sabe lo que significa que alguien le tienda la mano. De eso habla nuestra canción. La Navidad es la fiesta del amor y en ella todos tenemos un lugar.",
      "El 14 de diciembre, todos los vídeos navideños que revisamos sumaban 4,67 millones de visualizaciones en YouTube. Entre todas sus versiones, «Christmas Is for Us All» se acerca a los dos millones y medio. Tanto la versión dance como nuestro álbum «Christmas For You and Me» han tenido una acogida magnífica.",
      "Si sumamos las reproducciones y las descargas en otras plataformas, entre ellas Spotify, ya superamos los 4,7 millones. Estamos seguros de que, con nuestro álbum y todos nuestros vídeos navideños, pasaremos de los cinco millones antes de Navidad.",
      "Quizá esté sonando una de nuestras canciones mientras adornan el árbol. Quizá se la envíen a alguien a quien este año no podrán abrazar. Que nuestra música los acompañe en esos momentos es el mejor regalo que podríamos recibir. Gracias de todo corazón.",
    ],
  },
  pl: {
    title: "Święta są dla wszystkich",
    dateLabel: "14 grudnia 2026",
    excerpt: "Świąteczne teledyski, które sprawdziliśmy, mają łącznie około 4,7 miliona wyświetleń na samym YouTube. Naszymi życzeniami w czterech językach chcemy Wam za to podziękować.",
    greeting: "Życzymy Wam i Waszym bliskim spokojnych i radosnych Świąt Bożego Narodzenia.",
    read: "Nasze świąteczne życzenia",
    watch: "Obejrzyj w YouTube",
    count: "Około 4,7 miliona wyświetleń na samym YouTube",
    paragraphs: [
      "Drodzy Przyjaciele, gdziekolwiek na świecie mieszkacie, życzymy Wam z całego serca Świąt pełnych miłości i pokoju. Niech już same przygotowania upłyną Wam w spokoju i niech nie zabraknie czasu dla najbliższych.",
      "W naszym nowym teledysku „Christmas Is for Us All” dzieci biorą się za ręce i tańczą wokół choinki. Wędrujemy z Johannesburga do Hawany, z Warszawy do Palma de Mallorca. Zmienia się krajobraz, ale radość na twarzach dzieci jest wszędzie taka sama.",
      "Śpiewamy po angielsku, hiszpańsku, niemiecku i polsku, żeby słowa naszej piosenki mogły dotrzeć do ludzi w wielu zakątkach świata. Nawet jeśli ktoś nie zna żadnego z tych języków, wie, co znaczy wyciągnięta w jego stronę dłoń. O tym właśnie śpiewamy. Boże Narodzenie to święto miłości i jest w nim miejsce dla każdego.",
      "Do 14 grudnia wszystkie świąteczne teledyski, które sprawdziliśmy, miały łącznie 4,67 miliona wyświetleń na YouTube. Wszystkie wersje „Christmas Is for Us All” zbliżają się razem do dwóch i pół miliona wyświetleń. Bardzo ciepło przyjęliście także wersję taneczną i nasz album „Christmas For You and Me”.",
      "Po doliczeniu odtworzeń i pobrań z innych platform, w tym ze Spotify, mamy już ponad 4,7 miliona. Jesteśmy pewni, że dzięki naszemu albumowi i wszystkim świątecznym teledyskom jeszcze przed Świętami przekroczymy granicę pięciu milionów.",
      "Może jedna z naszych piosenek towarzyszy Wam właśnie przy ubieraniu choinki. Może wysyłacie ją komuś, kogo w tym roku nie możecie przytulić. To, że nasza muzyka może być z Wami w takich chwilach, jest dla nas najpiękniejszym prezentem. Z całego serca Wam dziękujemy.",
    ],
  },
};

export function christmasGreeting(locale: Locale) {
  return christmasStory[locale as keyof typeof christmasStory] ?? christmasStory.en;
}
