import type { Locale } from "@/lib/locale";

type YoutubeLabels = {
  saved: string;
  subscribers: string;
  rounded: string;
  growth: string;
  views: string;
  viewers: string;
  hours: string;
  recent: string;
};

// Public totals, Studio comparisons and time windows have different scopes.
export const youtubeLabels: Record<Locale, YoutubeLabels> = {
  de: { saved: "Letzter gespeicherter Stand", subscribers: "Abonnenten", rounded: "gerundet", growth: "Abonnentenentwicklung", views: "Aufrufe", viewers: "Einzelne Zuschauer", hours: "Wiedergabestunden", recent: "Aufrufe in 48 Stunden" },
  en: { saved: "Last saved figures", subscribers: "Subscribers", rounded: "rounded", growth: "Subscriber growth", views: "Views", viewers: "Unique viewers", hours: "Watch hours", recent: "Views in 48 hours" },
  pl: { saved: "Ostatnio zapisane dane", subscribers: "Subskrybenci", rounded: "w przybliżeniu", growth: "Wzrost liczby subskrybentów", views: "Wyświetlenia", viewers: "Unikalni widzowie", hours: "Godziny oglądania", recent: "Wyświetlenia w ciągu 48 godzin" },
  es: { saved: "Últimas cifras guardadas", subscribers: "Suscriptores", rounded: "cifra redondeada", growth: "Crecimiento de suscriptores", views: "Visualizaciones", viewers: "Espectadores únicos", hours: "Horas de visualización", recent: "Visualizaciones en 48 horas" },
  fr: { saved: "Dernier relevé", subscribers: "Abonnés", rounded: "arrondi", growth: "Évolution du nombre d’abonnés", views: "Vues", viewers: "Spectateurs uniques", hours: "Heures de visionnage", recent: "Vues en 48 heures" },
  it: { saved: "Ultimi dati salvati", subscribers: "Iscritti", rounded: "dato arrotondato", growth: "Crescita degli iscritti", views: "Visualizzazioni", viewers: "Spettatori unici", hours: "Ore di visualizzazione", recent: "Visualizzazioni in 48 ore" },
  pt: { saved: "Últimos dados guardados", subscribers: "Subscritores", rounded: "valor arredondado", growth: "Evolução dos subscritores", views: "Visualizações", viewers: "Espetadores únicos", hours: "Horas de visualização", recent: "Visualizações em 48 horas" },
  no: { saved: "Sist lagrede tall", subscribers: "Abonnenter", rounded: "avrundet", growth: "Abonnentvekst", views: "Visninger", viewers: "Unike seere", hours: "Seertid i timer", recent: "Visninger på 48 timer" },
  tr: { saved: "Son kaydedilen veriler", subscribers: "Aboneler", rounded: "yuvarlanmış", growth: "Abone artışı", views: "Görüntüleme", viewers: "Benzersiz izleyici", hours: "İzlenme süresi (saat)", recent: "48 saatte görüntüleme" },
  ru: { saved: "Последние сохранённые данные", subscribers: "Подписчики", rounded: "округлено", growth: "Прирост подписчиков", views: "Просмотры", viewers: "Уникальные зрители", hours: "Часы просмотра", recent: "Просмотры за 48 часов" },
  uk: { saved: "Останні збережені дані", subscribers: "Підписники", rounded: "округлено", growth: "Приріст підписників", views: "Перегляди", viewers: "Унікальні глядачі", hours: "Години перегляду", recent: "Перегляди за 48 годин" },
  ar: { saved: "آخر بيانات محفوظة", subscribers: "المشتركون", rounded: "تقريبًا", growth: "نمو عدد المشتركين", views: "المشاهدات", viewers: "المشاهدون الفريدون", hours: "ساعات المشاهدة", recent: "المشاهدات خلال 48 ساعة" },
  he: { saved: "הנתונים האחרונים שנשמרו", subscribers: "מנויים", rounded: "בקירוב", growth: "גידול במספר המנויים", views: "צפיות", viewers: "צופים ייחודיים", hours: "שעות צפייה", recent: "צפיות ב־48 שעות" },
  hi: { saved: "पिछले सहेजे गए आँकड़े", subscribers: "सदस्य", rounded: "लगभग", growth: "सदस्यों की संख्या में बढ़ोतरी", views: "व्यू", viewers: "अलग-अलग दर्शक", hours: "देखने का समय (घंटे)", recent: "48 घंटे में व्यू" },
  th: { saved: "ข้อมูลล่าสุดที่บันทึกไว้", subscribers: "ผู้ติดตาม", rounded: "โดยประมาณ", growth: "การเติบโตของผู้ติดตาม", views: "ยอดดู", viewers: "ผู้ชมที่ไม่ซ้ำกัน", hours: "เวลาในการรับชม (ชั่วโมง)", recent: "ยอดดูใน 48 ชั่วโมง" },
  zh: { saved: "最近保存的数据", subscribers: "订阅人数", rounded: "约数", growth: "订阅人数增长", views: "观看次数", viewers: "独立观众", hours: "观看时长（小时）", recent: "48 小时内的观看次数" },
  ja: { saved: "前回保存したデータ", subscribers: "チャンネル登録者数", rounded: "概数", growth: "登録者数の増加", views: "視聴回数", viewers: "ユニーク視聴者数", hours: "総再生時間（時間）", recent: "48 時間の視聴回数" },
  ko: { saved: "마지막으로 저장한 수치", subscribers: "구독자", rounded: "근삿값", growth: "구독자 증가", views: "조회수", viewers: "순 시청자 수", hours: "시청 시간", recent: "48시간 조회수" },
  id: { saved: "Data terakhir yang disimpan", subscribers: "Subscriber", rounded: "dibulatkan", growth: "Pertumbuhan subscriber", views: "Penayangan", viewers: "Penonton unik", hours: "Jam tayang", recent: "Penayangan dalam 48 jam" },
};
