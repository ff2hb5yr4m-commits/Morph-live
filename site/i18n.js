// Languages. The page is written in Hebrew; every other language replaces the Hebrew texts by this table: [Hebrew, English, German].
// To change a translation, edit it here. A Hebrew text that changes in the page must change here too, or it stays in Hebrew.
const I18N = (() => {
const TABLE = [
// page and header
['MORPH - פרויקט אלקטרוני ישראלי. הזמנת הופעות וליווי אישי.', 'MORPH - an Israeli electronic project. Bookings and personal mentoring.', 'MORPH - ein israelisches Electronic-Projekt. Booking und persönliches Mentoring.'],
['MORPH, לדף הבית', 'MORPH, go to the home page', 'MORPH, zur Startseite'],
['תפריט', 'Menu', 'Menü'],
['בחירת שפה', 'Choose a language', 'Sprache wählen'],
['בית', 'Home', 'Start'],
['הסיפור', 'The story', 'Die Story'],
['ליווי אישי', 'Personal mentoring', 'Mentoring'],
['Suitability Questionnaire', 'Questionnaire', 'Fragebogen'],
// home
['אלקטרוני ישראלי — סאונד עולמי', 'Israeli electronic — global sound', 'Electronic aus Israel — globaler Sound'],
['מוזיקה שאפשר להרגיש, לא רק לשמוע.', 'Music you can feel, not just hear.', 'Musik, die du fühlst, nicht nur hörst.'],
['MORPH הוא פרויקט אלקטרוני ישראלי המשלב מוזיקה, סיפור ורגש לכדי חוויה אחת.', 'MORPH is an Israeli electronic project that brings music, story and emotion together in one experience.', 'MORPH ist ein israelisches Electronic-Projekt, das Musik, Geschichte und Gefühl zu einem Erlebnis verbindet.'],
['כל הופעה היא מסע שנבנה כדי לחבר בין אנשים דרך מוזיקה, אנרגיה ואמת.', 'Every show is a journey, built to connect people through music, energy and truth.', 'Jeder Auftritt ist eine Reise, die Menschen durch Musik, Energie und Wahrheit verbindet.'],
['עצירת וידאו הרקע', 'Stop the background video', 'Hintergrundvideo anhalten'],
['הפעלת וידאו הרקע', 'Play the background video', 'Hintergrundvideo abspielen'],
['24 שנים', '24 years', '24 Jahre'],
['על הבמה', 'on stage', 'auf der Bühne'],
['אחד-על-אחד', 'One-on-one', 'Eins zu eins'],
['אולפן פרטי', 'Private studio', 'Privates Studio'],
['בהרצליה', 'in Herzliya, Israel', 'in Herzlia, Israel'],
['פסטיבל, מועדון, אירוע פרטי. סט חי שנשמע כמו אף אחד אחר, בנוי סביב הלילה שלכם.', 'Festival, club, private event. A live set that sounds like no one else, built around your night.', 'Festival, Club, private Feier. Ein Live-Set, das klingt wie kein anderes, gebaut für eure Nacht.'],
['קבלת הצעה', 'Get a quote', 'Angebot anfragen'],
['לימודי הפקה ודיג׳יי. אחד-על-אחד עם מישהו שמנגן על במות ולא סתם מציף בתיאוריה', 'Learn production and DJing, one-on-one with someone who plays real stages and won’t just drown you in theory', 'Producing und DJing lernen, eins zu eins mit jemandem, der auf Bühnen spielt und dich nicht nur mit Theorie überschüttet'],
['לפרטי הליווי', 'About the mentoring', 'Mehr zum Mentoring'],
['תמונות מהופעות', 'Photos from shows', 'Fotos von Auftritten'],
['MORPH מנגן בקיטאר אדום על הבמה', 'MORPH playing a red keytar on stage', 'MORPH spielt auf der Bühne eine rote Keytar'],
['MORPH מנגן בעמדה מתחת לאלומת אור כחולה', 'MORPH playing in the booth under a beam of blue light', 'MORPH spielt am Pult unter einem blauen Lichtstrahl'],
['MORPH עם הגב למצלמה וידיים באוויר מול הקהל', 'MORPH from behind, hands in the air, facing the crowd', 'MORPH von hinten, die Hände in der Luft, vor dem Publikum'],
['MORPH מחייך עם אוזניות בעמדה', 'MORPH smiling in the booth with headphones on', 'MORPH lächelt mit Kopfhörern am Pult'],
['MORPH פורש ידיים מול הקהל', 'MORPH spreading his arms to the crowd', 'MORPH breitet vor dem Publikum die Arme aus'],
['MORPH מחזיק את הכובע ומנגן בעמדה', 'MORPH holding his cap while playing in the booth', 'MORPH hält seine Cap fest und spielt am Pult'],
['MORPH יושב ליד קיטאר אדום', 'MORPH sitting next to a red keytar', 'MORPH sitzt neben einer roten Keytar'],
['התמונה הקודמת', 'Previous photo', 'Vorheriges Foto'],
['התמונה הבאה', 'Next photo', 'Nächstes Foto'],
['עצירת הקרוסלה', 'Stop the carousel', 'Karussell anhalten'],
['הפעלת הקרוסלה', 'Start the carousel', 'Karussell starten'],
['חדש', 'New', 'Neu'],
['קטעים מההופעה', 'Clips from the show', 'Ausschnitte aus dem Auftritt'],
['לצפייה בהופעה המלאה ב-YouTube', 'Watch the full show on YouTube', 'Den ganzen Auftritt auf YouTube ansehen'],
// story
['הסיפור של MORPH', 'The story of MORPH', 'Die Story von MORPH'],
['יש מוזיקה שנועדה לבדר.', 'Some music is made to entertain.', 'Manche Musik ist da, um zu unterhalten.'],
['ויש מוזיקה שנועדה לגרום לך להרגיש.', 'And some music is made to make you feel.', 'Und manche Musik ist da, damit du etwas fühlst.'],
['MORPH נולד מתוך האמונה שמוזיקה היא הרבה יותר מצלילים. היא יכולה להפוך זיכרון לרגש, כאוס למשמעות, ורגעים שאי אפשר להסביר לחוויה שאפשר להרגיש.', 'MORPH was born from the belief that music is far more than sounds. It can turn a memory into emotion, chaos into meaning, and moments beyond explanation into an experience you can feel.', 'MORPH entstand aus der Überzeugung, dass Musik viel mehr ist als Klänge. Sie kann Erinnerung in Gefühl verwandeln, Chaos in Bedeutung und unerklärliche Momente in ein Erlebnis, das man fühlen kann.'],
['השם MORPH מגיע מהמושג Metamorphosis - שינוי צורה.', 'The name MORPH comes from Metamorphosis - a change of form.', 'Der Name MORPH kommt von Metamorphosis - Verwandlung.'],
['אבל עבורי, שינוי הוא לא רק שינוי חיצוני. הוא היכולת להתפתח, להיבנות מחדש, וליצור משהו חדש מתוך מה שכבר קיים.', 'But for me, change is not only on the outside. It is the ability to evolve, to rebuild yourself, and to create something new out of what already exists.', 'Aber für mich ist Veränderung nicht nur etwas Äußeres. Sie ist die Fähigkeit, sich zu entwickeln, sich neu aufzubauen und aus dem, was schon da ist, etwas Neues zu schaffen.'],
['זו הסיבה שהפרויקט הזה קיים.', 'That is why this project exists.', 'Deshalb gibt es dieses Projekt.'],
['כל טראק, כל הופעה וכל יצירה הם חלק מאותו מסע.', 'Every track, every show and every creation is part of the same journey.', 'Jeder Track, jeder Auftritt und jedes Werk ist Teil derselben Reise.'],
['מסע שמחבר בין מוזיקה אלקטרונית, סיפור, תרבויות, רגש ודמיון לעולם אחד.', 'A journey that joins electronic music, story, cultures, emotion and imagination into one world.', 'Eine Reise, die elektronische Musik, Geschichten, Kulturen, Gefühl und Fantasie zu einer Welt verbindet.'],
['במהלך יותר משני עשורים מאחורי העמדות ובאולפן, למדתי שמוזיקה היא אחת השפות היחידות שמצליחות לעקוף את ההיגיון ולדבר ישירות אל הלב.', 'In more than two decades behind the decks and in the studio, I learned that music is one of the only languages that can bypass logic and speak straight to the heart.', 'In über zwei Jahrzehnten hinter den Decks und im Studio habe ich gelernt, dass Musik eine der wenigen Sprachen ist, die den Verstand umgehen und direkt zum Herzen sprechen.'],
['לפעמים היא אומרת את מה שמילים פשוט לא מצליחות.', 'Sometimes it says what words simply can’t.', 'Manchmal sagt sie das, was Worte einfach nicht schaffen.'],
['לכן ההופעות של MORPH לא נבנות כרשימת טראקים.', 'That is why MORPH shows are not built as a tracklist.', 'Darum sind MORPH-Auftritte nicht als Trackliste gebaut.'],
['הן נבנות כמסע.', 'They are built as a journey.', 'Sie sind als Reise gebaut.'],
['עם רגעים של עוצמה, שקט, מתח, שחרור, אור וחושך. כמו החיים עצמם.', 'With moments of power, silence, tension, release, light and darkness. Like life itself.', 'Mit Momenten von Kraft, Stille, Spannung, Befreiung, Licht und Dunkelheit. Wie das Leben selbst.'],
['מעבר למוזיקה, MORPH הוא גם קהילה. מקום שבו יצירה, למידה והתפתחות נפגשות. דרך ההופעות, התוכן וההדרכה, המטרה תמיד נשארת אותה מטרה: לעודד אנשים ליצור, להעז, ולהאמין שאפשר להמשיך להתפתח, כאמנים וכבני אדם.', 'Beyond the music, MORPH is also a community. A place where creating, learning and growing meet. Through the shows, the content and the teaching, the goal always stays the same: to encourage people to create, to dare, and to believe they can keep evolving, as artists and as human beings.', 'Über die Musik hinaus ist MORPH auch eine Community. Ein Ort, an dem Kreativität, Lernen und Entwicklung zusammenkommen. Bei den Auftritten, den Inhalten und im Unterricht bleibt das Ziel immer dasselbe: Menschen zu ermutigen, kreativ zu sein, etwas zu wagen und daran zu glauben, dass sie sich weiterentwickeln können, als Künstler und als Menschen.'],
['בסופו של דבר, MORPH הוא לא רק שם במה.', 'In the end, MORPH is not just a stage name.', 'Am Ende ist MORPH nicht nur ein Künstlername.'],
['זו תזכורת.', 'It is a reminder.', 'Es ist eine Erinnerung.'],
['שלא משנה מאיפה התחלנו, תמיד יש לנו את היכולת להשתנות, לצמוח ולהפוך לגרסה טובה יותר של עצמנו.', 'That no matter where we started, we always have the power to change, to grow and to become a better version of ourselves.', 'Dass wir uns, egal wo wir angefangen haben, immer verändern, wachsen und zu einer besseren Version von uns selbst werden können.'],
['ברוכים הבאים לעולם של MORPH.', 'Welcome to the world of MORPH.', 'Willkommen in der Welt von MORPH.'],
['MORPH יושב על ספת עור ליד קיטאר אדום', 'MORPH sitting on a leather sofa next to a red keytar', 'MORPH sitzt auf einem Ledersofa neben einer roten Keytar'],
// booking
['MORPH מרים ידיים מול הקהל מאחורי העמדה', 'MORPH raising his hands to the crowd from behind the booth', 'MORPH hebt hinter dem Pult die Hände vor dem Publikum'],
['צילום: Roy Halaf', 'Photo: Roy Halaf', 'Foto: Roy Halaf'],
['אתם מביאים את הקהל.', 'You bring the crowd.', 'Ihr bringt die Crowd.'],
['Morph מביא את הסט.', 'Morph brings the set.', 'Morph bringt das Set.'],
['אתם רק אומרים מתי ואיפה.', 'Just say when and where.', 'Ihr sagt nur, wann und wo.'],
['בקשת הזמנה', 'Booking request', 'Booking-Anfrage'],
['שם מלא', 'Full name', 'Vor- und Nachname'],
['אימייל', 'Email', 'E-Mail'],
['ספרו לי על האירוע', 'Tell me about the event', 'Erzählt mir von eurem Event'],
['טלפון', 'Phone', 'Telefon'],
['סוג האירוע', 'Type of event', 'Art des Events'],
['בחרו סוג אירוע', 'Choose a type of event', 'Art des Events wählen'],
['מועדון', 'Club', 'Club'],
['פסטיבל', 'Festival', 'Festival'],
['אירוע פרטי', 'Private event', 'Private Feier'],
['אירוע חברה', 'Company event', 'Firmenevent'],
['אירוע אחר', 'Other event', 'Anderes Event'],
['תאריך האירוע', 'Date of the event', 'Datum des Events'],
['מיקום האירוע', 'Location of the event', 'Ort des Events'],
['שליחת בקשה', 'Send request', 'Anfrage senden'],
// mentoring
['ליווי מורפי', 'Morph mentoring', 'Morph-Mentoring'],
['ללמוד לנגן את הסאונד', 'Learn to play the sound', 'Lerne, den Sound zu spielen'],
['לא קורס תיאוריה. אחד-על-אחד עם DJ שבאמת מנגן על במות.', 'Not a theory course. One-on-one with a DJ who actually plays stages.', 'Kein Theoriekurs. Eins zu eins mit einem DJ, der wirklich auf Bühnen spielt.'],
['ידע יש ביוטיוב. מנטור אין. לימודי DJ והפקה אחד-על-אחד באולפן פרטי בהרצליה, עם מישהו שלא רק מלמד מוזיקה, אלא חי אותה.', 'YouTube has the knowledge. It doesn’t have a mentor. One-on-one DJ and production lessons in a private studio in Herzliya, with someone who doesn’t just teach music, but lives it.', 'Wissen gibt es auf YouTube. Einen Mentor nicht. DJ- und Producing-Unterricht eins zu eins in einem privaten Studio in Herzlia, mit jemandem, der Musik nicht nur unterrichtet, sondern lebt.'],
['MORPH מחייך מאחורי העמדה, אוזניות על הצוואר', 'MORPH smiling behind the booth, headphones around his neck', 'MORPH lächelt hinter dem Pult, die Kopfhörer um den Hals'],
['למי זה מתאים', 'Who it is for', 'Für wen es passt'],
["DJs בתחילת הדרך: מיקסינג, ביטמאצ'ינג, Rekordbox, קריאת קהל וביטחון מאחורי העמדה", 'DJs starting out: mixing, beatmatching, Rekordbox, reading a crowd and confidence behind the decks', 'DJs am Anfang: Mixing, Beatmatching, Rekordbox, das Publikum lesen und Sicherheit hinter den Decks'],
['מפיקים שנתקעו: לופים אינסופיים, גרוב שלא זז, דרופ שלא עובד', 'Producers who are stuck: endless loops, a groove that won’t move, a drop that doesn’t work', 'Producer, die feststecken: endlose Loops, ein Groove, der nicht rollt, ein Drop, der nicht funktioniert'],
['יוצרים שרוצים זהות: לא רק טכניקה, אלא טעם, אופי ומותג אישי', 'Artists who want an identity: not only technique, but taste, character and a personal brand', 'Kreative, die eine Identität wollen: nicht nur Technik, sondern Geschmack, Charakter und eine eigene Marke'],
['קורס DJ', 'DJ course', 'DJ-Kurs'],
["Rekordbox, ביטמאצ'ינג ומיקסינג", 'Rekordbox, beatmatching and mixing', 'Rekordbox, Beatmatching und Mixing'],
['בניית סט נכון, קריאת קהל', 'Building a set the right way, reading a crowd', 'Ein Set richtig aufbauen, das Publikum lesen'],
['עבודה על ציוד Pioneer, הכנה לעמדה ולהופעות', 'Working on Pioneer gear, preparing for the booth and for shows', 'Arbeit mit Pioneer-Equipment, Vorbereitung auf Pult und Auftritte'],
['קורס הפקה ABLETON', 'ABLETON production course', 'ABLETON-Producing-Kurs'],
['הכנה מתקדמת לחיים כמוסיקאי עצמאי,', 'Advanced preparation for life as an independent musician', 'Intensive Vorbereitung auf das Leben als unabhängiger Musiker'],
['מציאת סטייל אישי אמיתי.', 'Finding a real style of your own', 'Einen echten eigenen Stil finden'],
['לימודי ABLETON LIVE אחד-על-אחד', 'ABLETON LIVE lessons, one-on-one.', 'ABLETON LIVE-Unterricht, eins zu eins.'],
['לא רק תיאוריה, אלא תהליך יצירה אמיתי.', 'Not just theory, but a real creative process.', 'Nicht nur Theorie, sondern ein echter kreativer Prozess.'],
['צריך ניסיון?', 'Do I need experience?', 'Brauche ich Erfahrung?'],
['לא. אפשר מאפס, ואפשר עם ניסיון ולבנות מסלול מתקדם.', 'No. You can start from zero, or come with experience and build an advanced track.', 'Nein. Du kannst bei null anfangen oder mit Erfahrung kommen und einen Weg für Fortgeschrittene aufbauen.'],
['אונליין או פרונטלי?', 'Online or in person?', 'Online oder vor Ort?'],
['פרונטלי באולפן בהרצליה, ובמקרים מסוימים אונליין.', 'In person at the studio in Herzliya, and in some cases online.', 'Vor Ort im Studio in Herzlia, in manchen Fällen online.'],
['צריך ציוד?', 'Do I need equipment?', 'Brauche ich Equipment?'],
['מחשב נייד.', 'A laptop.', 'Einen Laptop.'],
['אח״כ נבין מה כדאי לקנות רק כשבאמת צריך.', 'Later we’ll work out what is worth buying, only when it’s really needed.', 'Danach klären wir, was sich zu kaufen lohnt, und zwar erst, wenn du es wirklich brauchst.'],
['להגיש מועמדות', 'Apply now', 'Jetzt bewerben'],
['מועמדות לליווי אישי', 'Application for personal mentoring', 'Bewerbung für das Mentoring'],
['באיזה מסלול אתם?', 'Which track is for you?', 'Welcher Weg passt zu dir?'],
['בחרו מסלול', 'Choose a track', 'Weg wählen'],
['הפקה', 'Production', 'Producing'],
['גם DJ וגם הפקה', 'Both DJ and production', 'DJ und Producing'],
['כמה זמן אתם יוצרים או מתקלטים?', 'How long have you been producing or DJing?', 'Wie lange produzierst du schon oder legst auf?'],
['איפה בדיוק אתם תקועים עכשיו?', 'Where exactly are you stuck right now?', 'Wo genau steckst du gerade fest?'],
['מה הייתם רוצים להשיג מהליווי?', 'What would you like to get out of the mentoring?', 'Was möchtest du mit dem Mentoring erreichen?'],
['שליחת מועמדות', 'Send application', 'Bewerbung senden'],
// questionnaire page
['ליווי אישי 1-על-1 עם Morph', '1-on-1 mentoring with Morph', '1:1-Mentoring mit Morph'],
['התהליך מתחיל כאן. השאלון שלפניך נועד לבדוק את מידת ההתאמה לליווי האישי שלי - Morph Mentoring. אני מחפש יוצרים ומפיקים שמוכנים לקחת את הסאונד שלהם לקצה, בלי פשרות ובלי פילטרים.', 'The process starts here. This questionnaire checks how well you fit my personal mentoring - Morph Mentoring. I’m looking for artists and producers who are ready to take their sound to the edge, no compromises and no filters.', 'Hier beginnt der Prozess. Dieser Fragebogen zeigt, wie gut du zu meinem persönlichen Mentoring passt - Morph Mentoring. Ich suche Kreative und Producer, die ihren Sound bis ans Limit bringen wollen, ohne Kompromisse und ohne Filter.'],
['לאחר הגשת השאלון, אעבור על הפרטים שלך באופן אישי. במידה ואמצא שיש בינינו חיבור אמנותי ומקצועי, אצור איתך קשר לתיאום שיחת היכרות וצלילה לעומק המטרות שלך.', 'Once you send it, I’ll go over your details personally. If I find that we connect artistically and professionally, I’ll contact you to set up an intro call and dive deep into your goals.', 'Wenn du ihn abgeschickt hast, gehe ich deine Angaben persönlich durch. Wenn es künstlerisch und fachlich zwischen uns passt, melde ich mich bei dir für ein Kennenlerngespräch, in dem wir tief in deine Ziele eintauchen.'],
['MORPH מאחורי המיקסר, יד על הכובע', 'MORPH behind the mixer, hand on his cap', 'MORPH hinter dem Mixer, eine Hand an der Cap'],
['שאלון התאמה לליווי אישי Morph', 'Morph mentoring suitability questionnaire', 'Fragebogen zum Morph-Mentoring'],
['תהליך הליווי האישי שלי נועד למי שרוצה לקחת את ההפקה והסאונד שלו לקצה. השאלון הזה יעזור לי להבין איפה אתם נמצאים כרגע ואיך אני יכול לעזור לכם להגיע ליעדים שלכם. לאחר שתגישו את הבקשה, אני אעבור עליה ואחזור אליכם עם תשובה לגבי התאמה והמשך התהליך.', 'My personal mentoring is for people who want to take their production and sound to the edge. This questionnaire helps me understand where you are right now and how I can help you reach your goals. Once you send it, I’ll go over it and get back to you about whether it’s a fit and what comes next.', 'Mein persönliches Mentoring ist für alle, die ihr Producing und ihren Sound bis ans Limit bringen wollen. Dieser Fragebogen hilft mir zu verstehen, wo du gerade stehst und wie ich dir helfen kann, deine Ziele zu erreichen. Wenn du ihn abgeschickt hast, gehe ich ihn durch und sage dir, ob es passt und wie es weitergeht.'],
['אם הגעת לכאן, כנראה שאתה רוצה לקחת את המוזיקה שלך יותר ברצינות. הליווי מוגבל למספר מצומצם של מפיקים ו-DJs בכל חודש כדי לתת פוקוס מלא לכל אחד. אני עובד 1:1 בתהליך אישי שמותאם לרמה, למטרות ולקצב שלך...', 'If you got here, you probably want to take your music more seriously. The mentoring is limited to a small number of producers and DJs each month, so everyone gets full focus. I work 1:1, in a personal process that fits your level, your goals and your pace...', 'Wenn du hier bist, willst du deine Musik wahrscheinlich ernster nehmen. Das Mentoring ist auf wenige Producer und DJs pro Monat begrenzt, damit jeder die volle Aufmerksamkeit bekommt. Ich arbeite 1:1, in einem persönlichen Prozess, der zu deinem Level, deinen Zielen und deinem Tempo passt...'],
['חזרה', 'Back', 'Zurück'],
['הבא', 'Next', 'Weiter'],
['שליחת השאלון', 'Send questionnaire', 'Fragebogen senden'],
['שולח...', 'Sending...', 'Wird gesendet...'],
['כתובת המייל לא נראית תקינה.', 'The email address doesn’t look right.', 'Die E-Mail-Adresse sieht nicht richtig aus.'],
// questionnaire questions
['מה אתה רוצה לקחת לשלב הבא?', 'What do you want to take to the next level?', 'Was willst du aufs nächste Level bringen?'],
['הפקה מוזיקלית', 'Music production', 'Musikproduktion'],
['מסלול DJ', 'DJ track', 'DJ'],
['איפה אתה נמצא היום מבחינת DJ?', 'Where are you today as a DJ?', 'Wo stehst du heute als DJ?'],
['עדיין לא התחלתי', 'I haven’t started yet', 'Ich habe noch nicht angefangen'],
['מכיר את הבסיס אבל חסרה לי שליטה', 'I know the basics but lack control', 'Ich kenne die Grundlagen, aber mir fehlt die Kontrolle'],
['כבר מנגן ורוצה לעלות משמעותית ברמה', 'I already play and want to level up significantly', 'Ich lege schon auf und will deutlich besser werden'],
['כבר מופיע', 'I already perform', 'Ich trete schon auf'],
['מנוסה ורוצה לחדד את היכולות והזהות', 'I’m experienced and want to sharpen my skills and identity', 'Ich bin erfahren und will mein Können und meine Identität schärfen'],
['מה בעיקר היית רוצה לשפר?', 'What would you mainly like to improve?', 'Was möchtest du vor allem verbessern?'],
['טכניקה ושליטה בציוד', 'Technique and control of the gear', 'Technik und Umgang mit dem Equipment'],
['בניית סט', 'Building a set', 'Set-Aufbau'],
['קריאת קהל', 'Reading a crowd', 'Das Publikum lesen'],
['בחירת מוזיקה', 'Music selection', 'Musikauswahl'],
['מיקס ומעברים', 'Mixing and transitions', 'Mixing und Übergänge'],
['ביטחון בעמדה', 'Confidence in the booth', 'Sicherheit am Pult'],
['זהות וסגנון', 'Identity and style', 'Identität und Stil'],
['הכנה להופעות', 'Preparing for shows', 'Vorbereitung auf Auftritte'],
['אחר', 'Other', 'Anderes'],
['מסלול הפקה מוזיקלית', 'Music production track', 'Musikproduktion'],
['איפה אתה נמצא היום מבחינת הפקה מוזיקלית?', 'Where are you today in music production?', 'Wo stehst du heute in der Musikproduktion?'],
['התחלתי לבד וחסר לי בסיס מסודר', 'I started on my own and lack a solid foundation', 'Ich habe allein angefangen und mir fehlt eine solide Basis'],
['כבר מפיק אבל מתקשה לסיים טראקים', 'I already produce but struggle to finish tracks', 'Ich produziere schon, tue mich aber schwer, Tracks fertigzustellen'],
['מסיים מוזיקה אבל לא מרוצה מהרמה', 'I finish music but I’m not happy with the level', 'Ich stelle Musik fertig, bin aber mit dem Niveau nicht zufrieden'],
['כבר מוציא מוזיקה ורוצה קפיצה משמעותית', 'I already release music and want a big leap', 'Ich veröffentliche schon Musik und will einen großen Sprung machen'],
['סאונד', 'Sound', 'Sound'],
['כתיבה ורעיונות', 'Writing and ideas', 'Songwriting und Ideen'],
['סינתזה', 'Synthesis', 'Synthese'],
['מיקס', 'Mix', 'Mix'],
['סיום טראקים', 'Finishing tracks', 'Tracks fertigstellen'],
['זהות מוזיקלית', 'Musical identity', 'Musikalische Identität'],
['להפוך את מה שאני שומע בראש למוזיקה', 'Turning what I hear in my head into music', 'Aus dem, was ich im Kopf höre, Musik machen'],
['מסלול DJ + הפקה', 'DJ + production track', 'DJ + Producing'],
['מה הכי מתאר אותך?', 'What describes you best?', 'Was beschreibt dich am besten?'],
['מתחיל בשני התחומים', 'A beginner in both', 'Anfänger in beidem'],
['DJ שרוצה להיכנס לעולם ההפקה', 'A DJ who wants to get into production', 'DJ, der ins Producing einsteigen will'],
['מפיק שרוצה לפתח יכולות DJ', 'A producer who wants to develop DJ skills', 'Producer, der DJ-Skills aufbauen will'],
['עושה את שניהם ורוצה לעלות רמה', 'I do both and want to level up', 'Ich mache beides und will besser werden'],
['כבר מופיע ומפיק ורוצה להתפתח כאמן', 'I already perform and produce and want to grow as an artist', 'Ich trete schon auf, produziere und will mich als Künstler entwickeln'],
['באילו תחומים היית רוצה שנתמקד?', 'Which areas would you like us to focus on?', 'Auf welche Bereiche sollen wir uns konzentrieren?'],
['DJ: טכניקה, סטים ומעברים', 'DJ: technique, sets and transitions', 'DJ: Technik, Sets und Übergänge'],
['DJ: קריאת קהל וסגנון', 'DJ: reading a crowd and style', 'DJ: Publikum lesen und Stil'],
['הפקה: כתיבה וסאונד', 'Production: writing and sound', 'Producing: Songwriting und Sound'],
['הפקה: Arrangement ומיקס', 'Production: arrangement and mix', 'Producing: Arrangement und Mix'],
['הפקה: סיום טראקים וזהות מוזיקלית', 'Production: finishing tracks and musical identity', 'Producing: Tracks fertigstellen und musikalische Identität'],
['המטרות וההתאמה', 'Goals and fit', 'Deine Ziele'],
['מה הדבר המרכזי שהיית רוצה להיות מסוגל לעשות בעוד שנה שאתה עדיין לא מצליח לעשות היום?', 'What is the main thing you’d like to be able to do a year from now that you can’t do today?', 'Was möchtest du in einem Jahr vor allem können, was dir heute noch nicht gelingt?'],
['מה הכי עוצר אותך מלהגיע לשם לבד?', 'What stops you most from getting there on your own?', 'Was hält dich am meisten davon ab, das allein zu schaffen?'],
['כמה אתה רציני לגבי לעשות את השינוי הזה עכשיו?', 'How serious are you about making this change now?', 'Wie ernst ist es dir, diese Veränderung jetzt anzugehen?'],
['כרגע רק בודק אפשרויות', 'Just checking options for now', 'Ich schaue mich gerade nur um'],
['אני רוצה להתחיל ולהשקיע בזה ברצינות', 'I want to start and seriously invest in it', 'Ich will anfangen und ernsthaft investieren'],
['מתי היית רוצה להתחיל?', 'When would you like to start?', 'Wann möchtest du anfangen?'],
['עכשיו', 'Now', 'Jetzt'],
['בחודש הקרוב', 'Within the next month', 'Im nächsten Monat'],
['ב-1–3 החודשים הקרובים', 'In the next 1–3 months', 'In den nächsten 1–3 Monaten'],
['בהמשך', 'Later on', 'Später'],
['כרגע אני רק בודק', 'I’m only checking for now', 'Ich informiere mich erst einmal'],
['השקעה וציוד', 'Investment and equipment', 'Investition und Equipment'],
['חשוב שנהיה מתואמים גם לגבי ההשקעה', 'It’s important that we’re aligned on the investment too', 'Wichtig ist, dass wir uns auch bei der Investition einig sind'],
['הליווי הוא תהליך אישי 1:1, ולא קורס קבוצתי או שיעורים בודדים. מסלולי DJ נעים בדרך כלל סביב 8,000–9,500 ₪ ומסלולי הפקה מקיפים סביב 11,000–13,000 ₪, בהתאם למסלול ולצרכים. ניתן לפרוס את התשלום.', 'The mentoring is a personal 1:1 process, not a group course or single lessons. DJ tracks are usually around ₪8,000–9,500 and full production tracks around ₪11,000–13,000 (Israeli shekels), depending on the track and your needs. Payment can be split into installments.', 'Das Mentoring ist ein persönlicher 1:1-Prozess, kein Gruppenkurs und keine Einzelstunden. DJ-Programme liegen meist bei etwa 8.000–9.500 ₪, umfassende Producing-Programme bei etwa 11.000–13.000 ₪ (israelische Schekel), je nach Programm und Bedarf. Ratenzahlung ist möglich.'],
['המחיר אינו כולל ציוד, מחשב, תוכנות או ציוד אולפן/DJ לתרגול עצמאי; אלה עלולים לדרוש השקעה נוספת. במידת הצורך אעזור להבין מה באמת צריך.', 'The price does not include gear, a computer, software, or studio/DJ equipment for practising on your own; these may require further investment. If needed, I’ll help you work out what you really need.', 'Nicht im Preis enthalten sind Equipment, Computer, Software und Studio-/DJ-Equipment zum eigenen Üben; dafür können weitere Kosten anfallen. Bei Bedarf helfe ich dir herauszufinden, was du wirklich brauchst.'],
['אם נמצא שהתהליך מתאים בדיוק למה שאתה מחפש, האם רמת ההשקעה הזו ריאלית עבורך?', 'If we find the process is exactly what you’re looking for, is this level of investment realistic for you?', 'Wenn der Prozess genau das ist, was du suchst: Ist diese Investition für dich realistisch?'],
['כן, אני מוכן להשקיע בתהליך ברמה הזאת', 'Yes, I’m ready to invest at this level', 'Ja, ich bin bereit, in dieser Höhe zu investieren'],
['כן, אם קיימת אפשרות לפריסה לתשלומים', 'Yes, if I can pay in installments', 'Ja, wenn Ratenzahlung möglich ist'],
['יכול להיות, אני צריך קודם להבין לעומק מה אני מקבל', 'Maybe, I first need to understand in depth what I get', 'Vielleicht, ich muss erst genau verstehen, was ich bekomme'],
['לא כרגע, זה מעבר לתקציב שאני יכול להשקיע', 'Not right now, it’s beyond the budget I can invest', 'Im Moment nicht, das übersteigt mein Budget'],
['איזה ציוד כבר יש לך היום?', 'What equipment do you already have?', 'Welches Equipment hast du schon?'],
['יש לי את כל הציוד שאני צריך', 'I have all the equipment I need', 'Ich habe alles, was ich brauche'],
['יש לי חלק מהציוד', 'I have some of it', 'Ich habe einen Teil davon'],
['עדיין אין לי ציוד', 'I don’t have equipment yet', 'Ich habe noch kein Equipment'],
['אני לא בטוח מה אני צריך', 'I’m not sure what I need', 'Ich bin nicht sicher, was ich brauche'],
['כמעט סיימנו', 'Almost done', 'Fast geschafft'],
['מה גרם לך להחליט שהגיע הזמן לקחת את זה לשלב הבא?', 'What made you decide it’s time to take this to the next level?', 'Warum ist für dich jetzt der Moment, den nächsten Schritt zu machen?'],
['טלפון / WhatsApp', 'Phone / WhatsApp', 'Telefon / WhatsApp'],
['הפרטים נשארים ביני לבינך בלבד. אעבור עליהם ואחזור אליך אישית בוואטסאפ תוך 24 שעות', 'Your details stay strictly between us. I’ll go over them and get back to you personally on WhatsApp within 24 hours', 'Deine Angaben bleiben nur zwischen uns. Ich gehe sie durch und melde mich innerhalb von 24 Stunden persönlich per WhatsApp'],
['לא חובה', 'Optional', 'Optional'],
['תודה 🙏', 'Thank you 🙏', 'Danke 🙏'],
['עברתי איתך עכשיו את הצעד הראשון. אעבור על התשובות כדי להבין איפה אתה נמצא, מה אתה מחפש והאם התהליך מתאים. אם אראה שיש התאמה, נמשיך משם לשיחה קצרה.', 'We’ve just taken the first step together. I’ll go over your answers to understand where you are, what you’re looking for and whether the process fits. If I see a match, we’ll continue from there with a short call.', 'Den ersten Schritt haben wir gerade gemeinsam gemacht. Ich gehe deine Antworten durch, um zu verstehen, wo du stehst, was du suchst und ob der Prozess passt. Wenn es passt, geht es mit einem kurzen Gespräch weiter.'],
['לא חזרתי אליך תוך 24 שעות?', 'Didn’t hear from me within 24 hours?', 'Nach 24 Stunden noch nichts von mir gehört?'],
['כתבו לי בוואטסאפ', 'Message me on WhatsApp', 'Schreib mir auf WhatsApp'],
// sending
['שליחה בוואטסאפ', 'Send on WhatsApp', 'Per WhatsApp senden'],
['שליחה במייל', 'Send by email', 'Per E-Mail senden'],
['העתקה', 'Copy', 'Kopieren'],
['הועתק', 'Copied', 'Kopiert'],
['סמנו והעתיקו ידנית', 'Select and copy it by hand', 'Bitte markieren und selbst kopieren'],
['הפרטים מוכנים. נשאר לשלוח אותם:', 'Your details are ready. All that’s left is to send them:', 'Deine Angaben sind fertig. Jetzt nur noch absenden:'],
['השליחה לא יצאה מכאן. התשובות שמורות, אפשר לשלוח אותן כך:', 'It couldn’t be sent from here. Your answers are kept, and you can send them this way:', 'Das Senden hat hier nicht geklappt. Deine Antworten sind noch da, du kannst sie so schicken:'],
['MØRPH SCHOOL | בדיקת התאמה לליווי אישי', 'MØRPH SCHOOL | Mentoring suitability check', 'MØRPH SCHOOL | Fragebogen zum Mentoring'],
// footer and links menu
['פסיטראנס חי, בלי פילטרים.', 'Live psytrance, no filters.', 'Live-Psytrance, ohne Filter.'],
['© 2026 Morph. כל הזכויות שמורות.', '© 2026 Morph. All rights reserved.', '© 2026 Morph. Alle Rechte vorbehalten.'],
['וואטסאפ, רשתות ומוזיקה', 'WhatsApp, social media and music', 'WhatsApp, Social Media und Musik'],
['דברו איתי בוואטסאפ', 'Talk to me on WhatsApp', 'Schreib mir auf WhatsApp'],
['רוקדים איתי', 'Dance with me', 'Tanz mit mir'],
['לומדים איתי', 'Learn with me', 'Lern mit mir'],
['קבוצת וואטסאפ', 'WhatsApp group', 'WhatsApp-Gruppe'],
];
const COL = { en: 1, de: 2 }, ATTRS = ['aria-label', 'alt', 'title', 'data-title', 'content'];
const dict = new Map(TABLE.map(r => [r[0], r])), HEB = /[\u0590-\u05ff]/;
let lang = COL[document.documentElement.lang] ? document.documentElement.lang : 'he';

// Hebrew text -> current language; a text that is not in the table comes back as it is
const t = he => {
  if (lang === 'he') return he;
  const c = COL[lang], row = dict.get(he); if (row) return row[c];
  let m;
  if (m = /^שלב (\d) מתוך (\d)$/.exec(he)) return ['', `Step ${m[1]} of ${m[2]}`, `Schritt ${m[1]} von ${m[2]}`][c];
  if (m = /^חסרה תשובה: (.*)$/s.exec(he)) return ['', 'Missing answer: ', 'Antwort fehlt: '][c] + t(m[1]);
  if (m = /^(\d · )(.*)$/s.exec(he)) return m[1] + t(m[2]);
  return he;
};
// Remembers the Hebrew source of each text, so any language can follow any other
const src = new WeakMap(), known = s => HEB.test(s) || dict.has(s);
const text = n => {
  const v = n.data, k = v.trim(); if (!k) return;
  let s = src.get(n);
  if (HEB.test(k) || !s && known(k)) src.set(n, s = { k, a: v.slice(0, v.indexOf(k)), z: v.slice(v.indexOf(k) + k.length) });
  if (s) { const w = s.a + t(s.k) + s.z; if (w !== v) n.data = w; }
};
const attrs = e => ATTRS.forEach(a => {
  const v = e.getAttribute(a); if (!v) return;
  const m = src.get(e) || {};
  if (HEB.test(v) || !m[a] && known(v)) { m[a] = v; src.set(e, m); }
  if (m[a] && t(m[a]) !== v) e.setAttribute(a, t(m[a]));
});
function tr(root) {
  attrs(root); root.querySelectorAll(ATTRS.map(a => `[${a}]`).join()).forEach(attrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, n => n.parentElement.closest('script,style,pre,textarea') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
  for (let n = w.nextNode(); n; n = w.nextNode()) text(n);
}
const put = (el, he) => { el.textContent = he; tr(el); };
const label = (el, he) => { el.setAttribute('aria-label', he); tr(el); };

const btns = [...document.querySelectorAll('#lang button')];
function set(l) {
  lang = l;
  const h = document.documentElement; h.lang = l; h.dir = l === 'he' ? 'rtl' : 'ltr';
  btns.forEach(b => b.setAttribute('aria-pressed', b.value === l));
  tr(h);
}
btns.forEach(b => b.addEventListener('click', () => {
  set(b.value);
  try { localStorage.setItem('morph-lang', b.value); } catch {}
  // the address carries the language too, so a copied link opens in it
  try { const u = new URL(location.href); b.value === 'he' ? u.searchParams.delete('lang') : u.searchParams.set('lang', b.value); history.replaceState(history.state, '', u); } catch {}
}));
set(lang);
document.documentElement.classList.remove('tr');
return { t, tr, put, label };
})();
