
    // Complete Metadata for all 114 Surahs of the Holy Quran
    const SURAHS = [
      { n: 1, bn: "আল-ফাতিহা", ar: "الفاتحة", ayahs: 7, type: "মাক্কী" },
      { n: 2, bn: "আল-বাকারা", ar: "البقرة", ayahs: 286, type: "মাদানী" },
      { n: 3, bn: "আলে ইমরান", ar: "آل عمران", ayahs: 200, type: "মাদানী" },
      { n: 4, bn: "আন-নিসা", ar: "النساء", ayahs: 176, type: "মাদানী" },
      { n: 5, bn: "আল-মায়িদাহ", ar: "المائدة", ayahs: 120, type: "মাদানী" },
      { n: 6, bn: "আল-আনআম", ar: "الأنعام", ayahs: 165, type: "মাক্কী" },
      { n: 7, bn: "আল-আরাফ", ar: "الأعراف", ayahs: 206, type: "মাক্কী" },
      { n: 8, bn: "আল-আনফাল", ar: "الأنفال", ayahs: 75, type: "মাদানী" },
      { n: 9, bn: "আত-তাওবাহ", ar: "التوبة", ayahs: 129, type: "মাদানী" },
      { n: 10, bn: "ইউনুস", ar: "يونس", ayahs: 109, type: "মাক্কী" },
      { n: 11, bn: "হুদ", ar: "هود", ayahs: 123, type: "মাক্কী" },
      { n: 12, bn: "ইউসুফ", ar: "يوسف", ayahs: 111, type: "মাক্কী" },
      { n: 13, bn: "আর-রাদ", ar: "الرعد", ayahs: 43, type: "মাদানী" },
      { n: 14, bn: "ইবরাহীম", ar: "إبراهيم", ayahs: 52, type: "মাক্কী" },
      { n: 15, bn: "আল-হিজর", ar: "الحجر", ayahs: 99, type: "মাক্কী" },
      { n: 16, bn: "আন-নাহল", ar: "النحل", ayahs: 128, type: "মাক্কী" },
      { n: 17, bn: "বনী ইসরাঈল", ar: "الإسراء", ayahs: 111, type: "মাক্কী" },
      { n: 18, bn: "আল-কাহফ", ar: "الكهف", ayahs: 110, type: "মাক্কী" },
      { n: 19, bn: "মারইয়াম", ar: "مريم", ayahs: 98, type: "মাক্কী" },
      { n: 20, bn: "ত্বোয়া-হা", ar: "طه", ayahs: 135, type: "মাক্কী" },
      { n: 21, bn: "আল-আম্বিয়া", ar: "الأنبياء", ayahs: 112, type: "মাক্কী" },
      { n: 22, bn: "আল-হাজ্জ", ar: "الحج", ayahs: 78, type: "মাদানী" },
      { n: 23, bn: "আল-মুমিনূন", ar: "المؤمنون", ayahs: 118, type: "মাক্কী" },
      { n: 24, bn: "আন-নূর", ar: "النور", ayahs: 64, type: "মাদানী" },
      { n: 25, bn: "আল-ফুরকান", ar: "الفرقان", ayahs: 77, type: "মাক্কী" },
      { n: 26, bn: "আশ-শুআরা", ar: "الشعراء", ayahs: 227, type: "মাক্কী" },
      { n: 27, bn: "আন-নামল", ar: "النمل", ayahs: 93, type: "মাক্কী" },
      { n: 28, bn: "আল-কাসাস", ar: "القصص", ayahs: 88, type: "মাক্কী" },
      { n: 29, bn: "আল-আনকাবূত", ar: "العنكبوت", ayahs: 69, type: "মাক্কী" },
      { n: 30, bn: "আর-রূম", ar: "الروم", ayahs: 60, type: "মাক্কী" },
      { n: 31, bn: "লুকমান", ar: "لقمان", ayahs: 34, type: "মাক্কী" },
      { n: 32, bn: "আস-সাজদাহ", ar: "السجدة", ayahs: 30, type: "মাক্কী" },
      { n: 33, bn: "আল-আহযাব", ar: "الأحزاب", ayahs: 73, type: "মাদানী" },
      { n: 34, bn: "সাবা", ar: "سبأ", ayahs: 54, type: "মাক্কী" },
      { n: 35, bn: "ফাতির", ar: "فاطر", ayahs: 45, type: "মাক্কী" },
      { n: 36, bn: "ইয়াসীন", ar: "يس", ayahs: 83, type: "মাক্কী" },
      { n: 37, bn: "আস-সাফফাত", ar: "الصافات", ayahs: 182, type: "মাক্কী" },
      { n: 38, bn: "সোয়াদ", ar: "ص", ayahs: 88, type: "মাক্কী" },
      { n: 39, bn: "আয-যুমার", ar: "الزمر", ayahs: 75, type: "মাক্কী" },
      { n: 40, bn: "আল-মুমিন", ar: "غافر", ayahs: 85, type: "মাক্কী" },
      { n: 41, bn: "হা-মীম সাজদাহ", ar: "فصلت", ayahs: 54, type: "মাক্কী" },
      { n: 42, bn: "আশ-শূরা", ar: "الشورى", ayahs: 53, type: "মাক্কী" },
      { n: 43, bn: "আয-যুখরুফ", ar: "الزخرف", ayahs: 89, type: "মাক্কী" },
      { n: 44, bn: "আদ-দুখান", ar: "الدخان", ayahs: 59, type: "মাক্কী" },
      { n: 45, bn: "আল-জাসিয়াহ", ar: "الجاثية", ayahs: 37, type: "মাক্কী" },
      { n: 46, bn: "আল-আহকাফ", ar: "الأحقاف", ayahs: 35, type: "মাক্কী" },
      { n: 47, bn: "মুহাম্মাদ", ar: "محمد", ayahs: 38, type: "মাদানী" },
      { n: 48, bn: "আল-ফাতহ", ar: "الفتح", ayahs: 29, type: "মাদানী" },
      { n: 49, bn: "আল-হুজুরাত", ar: "الحجرات", ayahs: 18, type: "মাদানী" },
      { n: 50, bn: "ক্বাফ", ar: "ق", ayahs: 45, type: "মাক্কী" },
      { n: 51, bn: "আয-যারিয়াত", ar: "الذاريات", ayahs: 60, type: "মাক্কী" },
      { n: 52, bn: "আত-তূর", ar: "الطور", ayahs: 49, type: "মাক্কী" },
      { n: 53, bn: "আন-নাজম", ar: "النجم", ayahs: 62, type: "মাক্কী" },
      { n: 54, bn: "আল-ক্বামার", ar: "القمر", ayahs: 55, type: "মাক্কী" },
      { n: 55, bn: "আর-রহমান", ar: "الرحمن", ayahs: 78, type: "মাদানী" },
      { n: 56, bn: "আল-ওয়াকিয়াহ", ar: "الواقعة", ayahs: 96, type: "মাক্কী" },
      { n: 57, bn: "আল-হাদীদ", ar: "الحديد", ayahs: 29, type: "মাদানী" },
      { n: 58, bn: "আল-মুজাদালাহ", ar: "المجادلة", ayahs: 22, type: "মাদানী" },
      { n: 59, bn: "আল-হাশর", ar: "الحشر", ayahs: 24, type: "মাদানী" },
      { n: 60, bn: "আল-মুমতাহিনাহ", ar: "الممتحنة", ayahs: 13, type: "মাদানী" },
      { n: 61, bn: "আস-সাফ", ar: "الصف", ayahs: 14, type: "মাদানী" },
      { n: 62, bn: "আল-জুমুআহ", ar: "الجمعة", ayahs: 11, type: "মাদানী" },
      { n: 63, bn: "আল-মুনাফিকূন", ar: "المنافقون", ayahs: 11, type: "মাদানী" },
      { n: 64, bn: "আত-তাগাবুন", ar: "التغابن", ayahs: 18, type: "মাদানী" },
      { n: 65, bn: "আত-তালাক", ar: "الطلاق", ayahs: 12, type: "মাদানী" },
      { n: 66, bn: "আত-তাহরীম", ar: "التحريم", ayahs: 12, type: "মাদানী" },
      { n: 67, bn: "আল-মুলক", ar: "الملك", ayahs: 30, type: "মাক্কী" },
      { n: 68, bn: "আল-ক্বালাম", ar: "القلم", ayahs: 52, type: "মাক্কী" },
      { n: 69, bn: "আল-হাক্কাহ", ar: "الحاقة", ayahs: 52, type: "মাক্কী" },
      { n: 70, bn: "আল-মাআরিজ", ar: "المعارج", ayahs: 44, type: "মাক্কী" },
      { n: 71, bn: "নূহ", ar: "نوح", ayahs: 28, type: "মাক্কী" },
      { n: 72, bn: "আল-জিন", ar: "الجن", ayahs: 28, type: "মাক্কী" },
      { n: 73, bn: "আল-মুযযাম্মিল", ar: "المزمل", ayahs: 20, type: "মাক্কী" },
      { n: 74, bn: "আল-মুদ্দাসসির", ar: "المدثر", ayahs: 56, type: "মাক্কী" },
      { n: 75, bn: "আল-কিয়ামাহ", ar: "القيامة", ayahs: 40, type: "মাক্কী" },
      { n: 76, bn: "আদ-দাহর", ar: "الإنسان", ayahs: 31, type: "মাদানী" },
      { n: 77, bn: "আল-মুরসালাত", ar: "المرسلات", ayahs: 50, type: "মাক্কী" },
      { n: 78, bn: "আন-নাবা", ar: "النبأ", ayahs: 40, type: "মাক্কী" },
      { n: 79, bn: "আন-নাযিআত", ar: "النازعات", ayahs: 46, type: "মাক্কী" },
      { n: 80, bn: "আবাসা", ar: "عبس", ayahs: 42, type: "মাক্কী" },
      { n: 81, bn: "আত-তাকবীর", ar: "التكوير", ayahs: 29, type: "মাক্কী" },
      { n: 82, bn: "আল-ইনফিতার", ar: "الانفطار", ayahs: 19, type: "মাক্কী" },
      { n: 83, bn: "আত মুতাফ্‌ফিফীন", ar: "المطففين", ayahs: 36, type: "মাক্কী" },
      { n: 84, bn: "আল-ইনশিকাক", ar: "الانشقاق", ayahs: 25, type: "মাক্কী" },
      { n: 85, bn: "আল-বুরূজ", ar: "البروج", ayahs: 22, type: "মাক্কী" },
      { n: 86, bn: "আত-তারিক", ar: "الطارق", ayahs: 17, type: "মাক্কী" },
      { n: 87, bn: "আল-আলা", ar: "الأعلى", ayahs: 19, type: "মাক্কী" },
      { n: 88, bn: "আল-গাশিয়াহ", ar: "الغاشية", ayahs: 26, type: "মাক্কী" },
      { n: 89, bn: "আল-ফাজর", ar: "الفجر", ayahs: 30, type: "মাক্কী" },
      { n: 90, bn: "আল-বালাদ", ar: "البلد", ayahs: 20, type: "মাক্কী" },
      { n: 91, bn: "আশ-শামস", ar: "الشمس", ayahs: 15, type: "মাক্কী" },
      { n: 92, bn: "আল-লাইল", ar: "الليل", ayahs: 21, type: "মাক্কী" },
      { n: 93, bn: "আদ-দুহা", ar: "الضحى", ayahs: 11, type: "মাক্কী" },
      { n: 94, bn: "আল-ইনশিরাহ", ar: "الشرح", ayahs: 8, type: "মাক্কী" },
      { n: 95, bn: "আত-তীন", ar: "التين", ayahs: 8, type: "মাক্কী" },
      { n: 96, bn: "আল-আলাক", ar: "العلق", ayahs: 19, type: "মাক্কী" },
      { n: 97, bn: "আল-কদর", ar: "القدر", ayahs: 5, type: "মাক্কী" },
      { n: 98, bn: "আল-বাইয়্যিনাহ", ar: "البينة", ayahs: 8, type: "মাদানী" },
      { n: 99, bn: "আয-যিলযাল", ar: "الزلزلة", ayahs: 8, type: "মাদানী" },
      { n: 100, bn: "আল-আদিয়াত", ar: "العاديات", ayahs: 11, type: "মাক্কী" },
      { n: 101, bn: "আল-ক্বারিয়াহ", ar: "القارعة", ayahs: 11, type: "মাক্কী" },
      { n: 102, bn: "আত-তাকাসুর", ar: "التكاثر", ayahs: 8, type: "মাক্কী" },
      { n: 103, bn: "আল-আসর", ar: "العصر", ayahs: 3, type: "মাক্কী" },
      { n: 104, bn: "আল-হুমাযাহ", ar: "الهمزة", ayahs: 9, type: "মাক্কী" },
      { n: 105, bn: "আল-ফীল", ar: "الفيل", ayahs: 5, type: "মাক্কী" },
      { n: 106, bn: "কুরাইশ", ar: "قريش", ayahs: 4, type: "মাক্কী" },
      { n: 107, bn: "আল-মাউন", ar: "الماعون", ayahs: 7, type: "মাক্কী" },
      { n: 108, bn: "আল-কাউসার", ar: "الكوثر", ayahs: 3, type: "মাক্কী" },
      { n: 109, bn: "আল-কাফিরূন", ar: "الكافرون", ayahs: 6, type: "মাক্কী" },
      { n: 110, bn: "আন-নাসর", ar: "النصر", ayahs: 3, type: "মাদানী" },
      { n: 111, bn: "আল-লাহাব", ar: "المسد", ayahs: 5, type: "মাক্কী" },
      { n: 112, bn: "আল-ইখলাস", ar: "الإخلاص", ayahs: 4, type: "মাক্কী" },
      { n: 113, bn: "আল-ফালাক", ar: "الفلق", ayahs: 5, type: "মাক্কী" },
      { n: 114, bn: "আন-নাস", ar: "الناس", ayahs: 6, type: "মাক্কী" }
    ];

    // Pre-bundled Offline Starter Verses (Guarantees immediate offline functionality even on first visit)
    const BUILTIN_OFFLINE_DATA = {
      "1:1": {
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        pronunciation: "বিসমিল্লা-হির রাহমা-নির রাহীম।",
        translation: "পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি।",
        tafsir: "[১] প্রত্যেক গুরুত্বপূর্ণ কাজ আল্লাহর নাম নিয়ে শুরু করা সুন্নাত। 'রহমান' অর্থ যার দয়া সমগ্র সৃষ্টির জন্য ব্যাপক, আর 'রহীম' অর্থ যিনি মুমিনদের প্রতি বিশেষভাবে দয়ালু।",
        hadith: {
          text: "রাসূলুল্লাহ (সা.) বলেছেন: যে কোনো গুরুত্বপূর্ণ কাজ 'বিসমিল্লাহ' দ্বারা শুরু করা হয় না, তা বরকতশূন্য বা অসম্পূর্ণ থেকে যায়।",
          ref: "সুনানে আবু দাউদ ও ইবনে মাজাহ"
        }
      },
      "83:32": {
        arabic: "وَإِذَا رَأَوْهُمْ قَالُوٓا۟ إِنَّ هَـٰٓؤُلَآءِ لَضَآلُّونَ",
        pronunciation: "ওয়া ইযা-'রাআওহুম ক্বা-'লূ~ ইন্না হা~উলা~ই লাদ'আ~ল্লূন।",
        translation: "এবং যখন তাদেরকে দেখত, তখন বলত, এরাই তো পথভ্রষ্ট। [১]",
        tafsir: "[১] তওহীদবাদীরা মুশরিকদের দৃষ্টিতে এবং ঈমানদাররা কাফেরদের দৃষ্টিতে ভ্রষ্ট বলে পরিচিত। এই অবস্থা আজও বিদ্যমান রয়েছে। ভ্রষ্ট বাতিলপন্থীরা নিজেদেরকে হকপন্থী ভাবে এবং আসল হকপন্থীদেরকে ভ্রষ্ট মনে করে। এমনকি পরিপূর্ণরূপে বাতিল ফির্ক্বাও নিজেদের ছাড়া কাউকে মু'মিন বলে না এবং ভাবেও না। আল্লাহ তাআলা তাদেরকে হিদায়াত করুন।",
        hadith: {
          text: "রাসূলুল্লাহ (সা.) বলেছেন: ইসলাম অপরিচিত অবস্থায় শুরু হয়েছে এবং অচিরেই তা আবার অপরিচিত অবস্থায় ফিরে যাবে। সুতরাং সেই অপরিচিত (হকপন্থী) মুমিনদের জন্য সুসংবাদ!",
          ref: "সহীহ মুসলিম, হাদীস নং ১৪৫"
        }
      },
      "6:5": {
        arabic: "فَقَدْ كَذَّبُوا بِالْحَقِّ لَمَّا جَاءَهُمْ ۖ فَسَوْفَ يَأْتِيهِمْ أَنبَاءُ مَا كَانُوا بِهِ يَسْتَهْزِئُونَ",
        pronunciation: "ফাক্বাদ কাযযাবূ বিলহাক্বক্বি লাম্মা- জা~আহুম, ফাসাওফা ইয়া'তীহিম আম্বা~উ মা- কা-নূ বিহী ইয়াসতাহযিউন।",
        translation: "অতঃপর সত্য যখন তাদের কাছে এসেছে, তখন তারা তাকে মিথ্যা প্রতিপন্ন করেছে। সুতরাং তারা যে বিষয়ে ঠাট্টা-বিদ্রূপ করত, তার প্রকৃত সংবাদ শীঘ্রই তাদের কাছে পৌঁছে যাবে। [৫]",
        tafsir: "[৫] কাফের ও মুশরিকরা কুরআন ও রাসূল (সা.)-এর দাওয়াতকে মিথ্যা মনে করে ঠাট্টা করত। আল্লাহ তাআলা সতর্ক করে দিচ্ছেন যে, অচিরেই দুনিয়া ও আখিরাতে তারা এর বাস্তব পরিণাম দেখতে পাবে।",
        hadith: {
          text: "রাসূলুল্লাহ (সা.) বলেছেন: তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে নিজে কুরআন শিক্ষা করে এবং অন্যকে তা শিক্ষা দেয়।",
          ref: "সহীহ বুখারী, হাদীস নং ৫০২৭"
        }
      },
      "112:1": {
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        pronunciation: "ক্বুল হুওয়াল্লা-হু আহাদ।",
        translation: "বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়।",
        tafsir: "[১] মক্কার মুশরিকরা নবী করীম (সা.)-কে আল্লাহর বংশপরিচয় জিজ্ঞাসা করলে এই সূরা নাযিল হয়। আল্লাহ সত্তা, গুণাবলী ও ইবাদতের দিক থেকে সম্পূর্ণ একক; তাঁর কোনো সমকক্ষ নেই।",
        hadith: {
          text: "রাসূলুল্লাহ (সা.) বলেছেন: কসম সেই সত্তার যাঁর হাতে আমার প্রাণ, নিশ্চয়ই সূরা ইখলাস কুরআনের এক-তৃতীয়াংশের সমান।",
          ref: "সহীহ বুখারী, হাদীস নং ৫০১৩"
        }
      }
    };

    // Authentic Bangla Hadith Bank indexed by Surah & Topic
    const HADITH_BANK = {
      1: [
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: যে ব্যক্তি নামাযে সূরা ফাতিহা পাঠ করল না, তার নামায অসম্পূর্ণ।", ref: "সহীহ বুখারী ও সহীহ মুসলিম" },
        { text: "হাদীসে কুদসীতে আল্লাহ বলেন: আমি নামাযকে (সূরা ফাতিহাকে) আমার ও আমার বান্দার মাঝে দুই ভাগে ভাগ করেছি এবং আমার বান্দা যা চায় তা-ই পাবে।", ref: "সহীহ মুসলিম, হাদীস নং ৩৯৫" }
      ],
      2: [
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: তোমরা তোমাদের ঘরগুলোকে কবরস্থানে পরিণত করো না। নিশ্চয়ই যে ঘরে সূরা বাকারা পাঠ করা হয়, শয়তান সে ঘর থেকে পালিয়ে যায়।", ref: "সহীহ মুসলিম, হাদীস নং ৭৮০" },
        { text: "নবী (সা.) বলেছেন: যে ব্যক্তি রাতে সূরা বাকারার শেষ দুটি আয়াত পাঠ করবে, তার জন্য তা-ই যথেষ্ট হবে।", ref: "সহীহ বুখারী, হাদীস নং ৫০০৯" }
      ],
      18: [
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: যে ব্যক্তি জুমার দিনে সূরা কাহফ তিলাওয়াত করবে, তার জন্য দুই জুমার মধ্যবর্তী সময় নূর (আলো) দ্বারা আলোকিত হয়ে থাকবে।", ref: "সুনানে বায়হাকী ও মুস্তাদরাকে হাকিম" }
      ],
      36: [
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: প্রত্যেক বস্তুর একটি হৃদয় আছে, আর আল-কুরআনের হৃদয় হলো সূরা ইয়াসীন।", ref: "সুনানে তিরমিযী, হাদীস নং ২৮৮৭" }
      ],
      55: [
        { text: "জাবির (রা.) বর্ণনা করেন: রাসূলুল্লাহ (সা.) সাহাবীদের সামনে সূরা আর-রহমান পাঠ করলেন এবং বললেন, জিনেরা তোমাদের চেয়ে উত্তম জবাব দিয়েছিল; যখনই আমি পড়তাম 'ফাবিআয়্যি আ-লা-ই রাব্বিকুমা তুকাযযিবান', তারা বলত—হে আমাদের রব, আমরা আপনার কোনো নিয়ামতই অস্বীকার করি না।", ref: "সুনানে তিরমিযী, হাদীস নং ৩২৯১" }
      ],
      67: [
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: কুরআনে ত্রিশ আয়াত বিশিষ্ট একটি সূরা (সূরা মুলক) রয়েছে, যা তার পাঠকারীর জন্য সুপারিশ করবে যতক্ষণ না তাকে ক্ষমা করে দেওয়া হয়।", ref: "সুনানে আবু দাউদ ও তিরমিযী" }
      ],
      83: [
        { text: "ইবনে উমর (রা.) হতে বর্ণিত: রাসূলুল্লাহ (সা.) বলেছেন, মাপে কমদানকারীদের জন্য ধ্বংস; কিয়ামতের দিন মানুষ রাব্বুল আলামীনের সামনে দণ্ডায়মান হবে।", ref: "সহীহ বুখারী, হাদীস নং ৪৯৩৮" },
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: ইসলাম অপরিচিত অবস্থায় শুরু হয়েছে এবং অচিরেই তা আবার অপরিচিত অবস্থায় ফিরে যাবে। সুতরাং সেই হকপন্থী মুমিনদের জন্য সুসংবাদ!", ref: "সহীহ মুসলিম, হাদীস নং ১৪৫" }
      ],
      112: [
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: কসম সেই সত্তার যাঁর হাতে আমার প্রাণ, নিশ্চয়ই সূরা ইখলাস কুরআনের এক-তৃতীয়াংশের সমান।", ref: "সহীহ বুখারী, হাদীস নং ৫০১৩" }
      ],
      113: [
        { text: "আয়েশা (রা.) বলেন: রাসূলুল্লাহ (সা.) প্রতি রাতে বিছানায় যাওয়ার পূর্বে সূরা ইখলাস, সূরা ফালাক ও সূরা নাস পড়ে দুই হাতে ফুঁ দিয়ে সমস্ত শরীরে মুছে নিতেন।", ref: "সহীহ বুখারী, হাদীস নং ৫০১৭" }
      ],
      114: [
        { text: "রাসূলুল্লাহ (সা.) উকবা ইবনে আমির (রা.)-কে বললেন: আজ রাতে আমার ওপর এমন আয়াতসমূহ নাযিল হয়েছে যার অনুরূপ কখনো দেখা যায়নি—তা হলো কুল আউযু বিরাব্বিল ফালাক ও কুল আউযু বিরাব্বিন নাস।", ref: "সহীহ মুসলিম, হাদীস নং ৮১৪" }
      ],
      default: [
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে নিজে কুরআন শিক্ষা করে এবং অন্যকে তা শিক্ষা দেয়।", ref: "সহীহ বুখারী, হাদীস নং ৫০২৭" },
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: যে ব্যক্তি আল্লাহর কিতাব থেকে একটি হরফ পাঠ করবে, তার জন্য একটি নেকী রয়েছে, আর প্রতিটি নেকী দশগুণ পর্যন্ত বৃদ্ধি করা হয়।", ref: "সুনানে তিরমিযী, হাদীস নং ২৯১০" },
        { text: "রাসূলুল্লাহ (সা.) বলেছেন: কুরআনে দক্ষ ব্যক্তি সম্মানিত নেককার ফেরেশতাদের সাথে থাকবেন, আর যে ব্যক্তি আটকে আটকে কষ্ট করে কুরআন পাঠ করে, তার জন্য রয়েছে দ্বিগুণ সওয়াব।", ref: "সহীহ মুসলিম, হাদীস নং ৭৯৮" }
      ]
    };

    // Offline Storage Engine (IndexedDB for Surah Texts + Cache Storage for Audio MP3s)
    const DB_NAME = "AhsanulBayanOfflineDB_v1";
    const STORE_SURAHS = "surahs";
    const AUDIO_CACHE_NAME = "alafasy-audio-offline-v1";
    let dbPromise = null;

    function openOfflineDB() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve, reject) => {
        if (!window.indexedDB) {
          resolve(null);
          return;
        }
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_SURAHS)) {
            db.createObjectStore(STORE_SURAHS, { keyPath: "surahNum" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
      return dbPromise;
    }

    async function saveSurahToDB(surahNum, versesMap) {
      try {
        const db = await openOfflineDB();
        if (!db) return;
        return new Promise((resolve) => {
          const tx = db.transaction(STORE_SURAHS, "readwrite");
          tx.objectStore(STORE_SURAHS).put({
            surahNum,
            verses: versesMap,
            savedAt: Date.now()
          });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        });
      } catch (e) {
        return false;
      }
    }

    async function getSurahFromDB(surahNum) {
      try {
        const db = await openOfflineDB();
        if (!db) return null;
        return new Promise((resolve) => {
          const tx = db.transaction(STORE_SURAHS, "readonly");
          const req = tx.objectStore(STORE_SURAHS).get(surahNum);
          req.onsuccess = () => resolve(req.result ? req.result.verses : null);
          req.onerror = () => resolve(null);
        });
      } catch (e) {
        return null;
      }
    }

    async function getSavedSurahNumbers() {
      try {
        const db = await openOfflineDB();
        if (!db) return [];
        return new Promise((resolve) => {
          const tx = db.transaction(STORE_SURAHS, "readonly");
          const req = tx.objectStore(STORE_SURAHS).getAllKeys();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => resolve([]);
        });
      } catch (e) {
        return [];
      }
    }

    // Real Service Worker (sw.js): অ্যাপ শেল, ফন্ট ও হিরো অফলাইনে ক্যাশ করে
    if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }

    // App State
    const state = {
      surah: 1,
      ayah: 1,
      cache: {}, // Memory cache: { "surahNum": { "ayahNum": { arabic, pronunciation, translation, tafsir, hadith, globalNum } } }
      savedSurahsSet: new Set(),
      bookmarks: JSON.parse(localStorage.getItem("quran_bookmarks_v1") || '["1:1", "83:32"]'),
      settings: Object.assign({
        showArabic: true,
        showPronunciation: true,
        showTranslation: true,
        showTafsir: true,
        showHadith: true,
        arabicFont: "'Scheherazade New', 'Amiri Quran', serif",
        arabicSize: 46,
        fsArabicSize: 56,
        banglaSize: 19,
        tafsirSize: 17,
        theme: "dark",
        focusReadingMode: false,
        autoPlayNext: true,
        repeatAyah: false,
        playbackRate: 1.0
      }, JSON.parse(localStorage.getItem("quran_settings_v2") || "{}")),
      isFullscreenArabic: false,
      isAudioPlaying: false,
      activeAudioBlobUrl: null
    };

    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    const arDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

    function toBnNum(num) {
      return String(num).replace(/\d/g, d => bnDigits[d]);
    }

    function toArNum(num) {
      return String(num).replace(/\d/g, d => arDigits[d]);
    }

    function pad3(num) {
      return String(num).padStart(3, "0");
    }

    function getGlobalAyahNumber(surahNum, ayahNum) {
      let total = 0;
      for (let i = 0; i < surahNum - 1; i++) {
        total += SURAHS[i].ayahs;
      }
      return total + ayahNum;
    }

    // Mishary Rashid Alafasy Audio URLs (Primary: EveryAyah 128kbps, Fallback: Islamic Network CDN)
    function getAlafasyAudioUrls(surahNum, ayahNum) {
      const s = pad3(surahNum);
      const a = pad3(ayahNum);
      const globalNum = getGlobalAyahNumber(surahNum, ayahNum);
      return [
        `https://everyayah.com/data/Alafasy_128kbps/${s}${a}.mp3`,
        `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalNum}.mp3`
      ];
    }

    async function getAudioSourceForAyah(surahNum, ayahNum, autoCache = true) {
      const urls = getAlafasyAudioUrls(surahNum, ayahNum);
      const cacheKey = `https://offline-quran.local/alafasy/${pad3(surahNum)}${pad3(ayahNum)}.mp3`;

      if ("caches" in window) {
        try {
          const cache = await caches.open(AUDIO_CACHE_NAME);
          const cachedResp = await cache.match(cacheKey);
          if (cachedResp) {
            const blob = await cachedResp.blob();
            return { src: URL.createObjectURL(blob), isOffline: true };
          }

          if (autoCache && navigator.onLine) {
            // Background fetch & store into Cache Storage for future offline playback
            fetch(urls[0]).then(async (resp) => {
              if (resp && resp.ok) {
                await cache.put(cacheKey, resp.clone());
                updateAudioOfflineBadge();
              }
            }).catch(() => {});
          }
        } catch (e) {}
      }

      return { src: urls[0], fallbackSrc: urls[1], isOffline: false };
    }

    async function isAyahAudioCached(surahNum, ayahNum) {
      if (!("caches" in window)) return false;
      try {
        const cache = await caches.open(AUDIO_CACHE_NAME);
        const cacheKey = `https://offline-quran.local/alafasy/${pad3(surahNum)}${pad3(ayahNum)}.mp3`;
        const match = await cache.match(cacheKey);
        return Boolean(match);
      } catch (e) {
        return false;
      }
    }

    async function updateAudioOfflineBadge() {
      const cached = await isAyahAudioCached(state.surah, state.ayah);
      const badge = document.getElementById("audioOfflineBadge");
      badge.textContent = cached ? "✓ অফলাইন অডিও" : "";
    }

    function showToast(msg) {
      const toast = document.getElementById("statusToast");
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => toast.classList.remove("show"), 2000);
    }

    function saveSettings() {
      localStorage.setItem("quran_settings_v2", JSON.stringify(state.settings));
    }

    function applySettingsUI() {
      const s = state.settings;
      document.body.classList.toggle("theme-sepia", s.theme === "sepia");
      document.body.classList.toggle("focus-reading-mode", Boolean(s.focusReadingMode));
      const focusBtn = document.getElementById("focusModeBtn");
      if (focusBtn) {
        focusBtn.classList.toggle("active", Boolean(s.focusReadingMode));
        focusBtn.textContent = s.focusReadingMode ? "মেনু" : "আড়াল";
      }
      document.getElementById("themeDarkBtn").classList.toggle("active", s.theme === "dark");
      document.getElementById("themeSepiaBtn").classList.toggle("active", s.theme === "sepia");

      document.documentElement.style.setProperty("--arabic-font", s.arabicFont);
      document.documentElement.style.setProperty("--arabic-size", s.arabicSize + "px");
      document.documentElement.style.setProperty("--bangla-size", s.banglaSize + "px");
      document.documentElement.style.setProperty("--tafsir-size", s.tafsirSize + "px");

      document.getElementById("fsArabicVerse").style.fontSize = s.fsArabicSize + "px";

      document.getElementById("arabicFontSelect").value = s.arabicFont;
      document.getElementById("arabicSizeVal").textContent = s.arabicSize + "px";
      document.getElementById("banglaSizeVal").textContent = s.banglaSize + "px";
      document.getElementById("tafsirSizeVal").textContent = s.tafsirSize + "px";

      document.getElementById("arabicSizeSlider").value = s.arabicSize;
      document.getElementById("banglaSizeSlider").value = s.banglaSize;
      document.getElementById("tafsirSizeSlider").value = s.tafsirSize;

      document.getElementById("toggleArabic").checked = s.showArabic;
      document.getElementById("togglePronunciation").checked = s.showPronunciation;
      document.getElementById("toggleTranslation").checked = s.showTranslation;
      document.getElementById("toggleTafsir").checked = s.showTafsir;
      document.getElementById("toggleHadith").checked = s.showHadith;

      document.getElementById("sectionArabic").style.display = s.showArabic ? "block" : "none";
      document.getElementById("sectionPronunciation").style.display = s.showPronunciation ? "block" : "none";
      document.getElementById("sectionTranslation").style.display = s.showTranslation ? "block" : "none";
      document.getElementById("sectionTafsir").style.display = s.showTafsir ? "block" : "none";
      document.getElementById("sectionHadith").style.display = s.showHadith ? "block" : "none";

      document.getElementById("autoPlayNextBtn").classList.toggle("active", s.autoPlayNext);
      document.getElementById("repeatAyahBtn").classList.toggle("active", s.repeatAyah);
      document.getElementById("speedBtn").textContent = s.playbackRate.toFixed(2).replace(/\.00$/, ".0") + "x";
      document.getElementById("quranAudioPlayer").playbackRate = s.playbackRate;
    }

    function updateNetworkBadge() {
      const badge = document.getElementById("networkStatusBadge");
      if (navigator.onLine) {
        badge.textContent = "● অনলাইন";
        badge.classList.remove("is-offline");
      } else {
        badge.textContent = "● অফলাইন";
        badge.classList.add("is-offline");
      }
    }

    // Highlight Tajweed markers gently in Arabic
    function formatArabicWithHighlight(text) {
      return text.replace(/([ن|م]ّ)/g, '<span class="tajweed-ghunnah">$1</span>');
    }


    // Accurate Arabic (Uthmani & Standard) to Bangla Phonetic Transliteration
    function arabicToBanglaPronunciation(arText) {
      if (!arText) return "";
      // Clean waqf marks and extra symbols while keeping letters, harakat, shadda, sukun, maddah, hamza
      let text = arText
        .replace(/[ۖۗۘۙۚۛۜ۞۩۝]/g, " ")
        .replace(/ـ/g, "")
        .replace(/\s+/g, " ")
        .trim();

      const words = text.split(" ");
      const bnWords = words.map(w => convertArabicWordToBangla(w)).filter(Boolean);
      return bnWords.join(" ") + "।";
    }

    function convertArabicWordToBangla(word) {
      if (!word) return "";

      // Common exact Quranic words & prefixes for natural, authentic Bangladeshi Tajweed pronunciation
      const exactDict = {
        "بِسْمِ": "বিসমি",
        "اللَّهِ": "ল্লা-হি",
        "اللَّهُ": "আল্লা-হু",
        "اللَّهَ": "আল্লা-হা",
        "لِلَّهِ": "লিল্লা-হি",
        "الرَّحْمَٰنِ": "ররাহমা-নি",
        "الرَّحِيمِ": "ররাহীম",
        "الْحَمْدُ": "আলহামদু",
        "رَبِّ": "রাব্বি",
        "الْعَالَمِينَ": "লআ-লামীন",
        "مَالِكِ": "মা-লিকি",
        "يَوْمِ": "ইয়াওমি",
        "الدِّينِ": "দ্দ্বীন",
        "إِيَّاكَ": "ইয়্যা-কা",
        "نَعْبُدُ": "না'বুদু",
        "نَسْتَعِينُ": "নাসতাঈন",
        "اهْدِنَا": "ইহদিনা-",
        "الصِّرَاطَ": "স্সিরা-ত্বা",
        "الْمُسْتَقِيمَ": "লমুসতাক্বীম",
        "صِرَاطَ": "সিরা-ত্বা",
        "الَّذِينَ": "ল্লাযীনা",
        "أَنْعَمْتَ": "আন'আমতা",
        "عَلَيْهِمْ": "আলাইহিম",
        "غَيْرِ": "গাইরি",
        "الْمَغْضُوبِ": "লমাগদ্বূবি",
        "وَلَا": "ওয়ালা-",
        "الضَّالِّينَ": "দ্দ্বা~ল্লীন",
        "قُلْ": "ক্বুল",
        "هُوَ": "হুওয়া",
        "أَحَدٌ": "আহাদ",
        "الصَّمَدُ": "স্সামাদ",
        "فَقَدْ": "ফাক্বাদ",
        "كَذَّبُوا": "কাযযাবূ",
        "بِالْحَقِّ": "বিলহাক্বক্বি",
        "لَمَّا": "লাম্মা-",
        "جَاءَهُمْ": "জা~আহুম",
        "فَسَوْفَ": "ফাসাওফা",
        "يَأْتِيهِمْ": "ইয়া'তীহিম",
        "أَنْبَاءُ": "আম্বা~উ",
        "مَا": "মা-",
        "كَانُوا": "কা-নূ",
        "بِهِ": "বিহী",
        "يَسْتَهْزِئُونَ": "ইয়াসতাহযিউন"
      };

      // Strip tatweel/sifr mustadeer for dictionary lookup
      const cleanLookup = word.replace(/[ۣ۟۠ۡۢۤۥۦۧۨ]/g, "");
      if (exactDict[cleanLookup]) {
        return exactDict[cleanLookup];
      }

      // Consonant mapping table (Bangladeshi Islamic Foundation / Qari standard)
      const consMap = {
        "ب": "ব",
        "ت": "ত",
        "ث": "ছ",
        "ج": "জ",
        "ح": "হ",
        "خ": "খ",
        "د": "দ",
        "ذ": "য",
        "ر": "র",
        "ز": "য",
        "س": "স",
        "ش": "শ",
        "ص": "স",
        "ض": "দ্ব",
        "ط": "ত্ব",
        "ظ": "য্ব",
        "ع": "আ'",
        "غ": "গ",
        "ف": "ফ",
        "ق": "ক্ব",
        "ك": "ক",
        "ل": "ল",
        "م": "ম",
        "ن": "ন",
        "ه": "হ",
        "ة": "ত",
        "و": "ও",
        "ي": "ইয়",
        "ى": "আ-",
        "ء": "আ",
        "أ": "আ",
        "إ": "ই",
        "ؤ": "উ",
        "ئ": "ই",
        "آ": "আ~"
      };

      const FATHA = "َ";
      const DAMMA = "ُ";
      const KASRA = "ِ";
      const FATHATAN = "ً";
      const DAMMATAN = "ٌ";
      const KASRATAN = "ٍ";
      const SHADDA = "ّ";
      const SUKUN = "ْ";
      const KHANJAR_ALIF = "ٰ";
      const MADDAH = "ٓ";
      const HAMZA_ABOVE = "ٔ";

      // Normalize Uthmani small high sukun (ۡ) to standard sukun
      let w = word.replace(/ۡ/g, SUKUN).replace(/[ۣ۟۠ۢۤۥۦۧۨ]/g, "");

      // Handle definite article ال at start of word
      let prefix = "";
      const sunLetters = "تثدذرزسشصضطظلن";
      if (w.startsWith("ٱل") || w.startsWith("ال")) {
        const rest = w.slice(2);
        const firstBase = rest[0] || "";
        if (sunLetters.includes(firstBase)) {
          prefix = "আ" + (consMap[firstBase] || "");
          w = rest;
        } else {
          prefix = "আল";
          w = rest;
        }
      } else if (w.startsWith("بِٱل") || w.startsWith("بِال")) {
        const rest = w.slice(3);
        const firstBase = rest[0] || "";
        if (sunLetters.includes(firstBase)) {
          prefix = "বি" + (consMap[firstBase] || "");
          w = rest;
        } else {
          prefix = "বিল";
          w = rest;
        }
      } else if (w.startsWith("وَٱل") || w.startsWith("وَال")) {
        const rest = w.slice(3);
        const firstBase = rest[0] || "";
        if (sunLetters.includes(firstBase)) {
          prefix = "ওয়া" + (consMap[firstBase] || "");
          w = rest;
        } else {
          prefix = "ওয়াল";
          w = rest;
        }
      } else if (w.startsWith("لِل")) {
        const rest = w.slice(2);
        const firstBase = rest[0] || "";
        if (sunLetters.includes(firstBase)) {
          prefix = "লি" + (consMap[firstBase] || "");
          w = rest;
        } else {
          prefix = "লিল";
          w = rest;
        }
      }

      let out = prefix;
      const chars = Array.from(w);
      let i = 0;

      while (i < chars.length) {
        const ch = chars[i];

        // Skip standalone diacritics if any
        if (!consMap[ch] && ch !== "ا" && ch !== "ٱ") {
          i++;
          continue;
        }

        // Gather diacritics immediately following this base letter
        let hasShadda = false;
        let vowel = "";
        let hasSukun = false;
        let hasMaddah = false;
        let hasKhanjarAlif = false;
        let j = i + 1;

        while (j < chars.length && !consMap[chars[j]] && chars[j] !== "ا" && chars[j] !== "ٱ") {
          const d = chars[j];
          if (d === SHADDA) hasShadda = true;
          else if (d === FATHA || d === FATHATAN) vowel = d;
          else if (d === DAMMA || d === DAMMATAN) vowel = d;
          else if (d === KASRA || d === KASRATAN) vowel = d;
          else if (d === SUKUN) hasSukun = true;
          else if (d === MADDAH) hasMaddah = true;
          else if (d === KHANJAR_ALIF) hasKhanjarAlif = true;
          j++;
        }

        // Handle Alif / Alif Wasla
        if (ch === "ا" || ch === "ٱ") {
          if (i === 0 && !prefix) {
            if (vowel === KASRA) out += "ই";
            else if (vowel === DAMMA) out += "উ";
            else if (hasMaddah) out += "আ~";
            else out += "আ";
          } else {
            // Elongation alif after fatha
            if (out.endsWith("া")) {
              out += hasMaddah ? "~" : "-";
            } else if (!hasSukun && i < chars.length - 1) {
              out += "া-";
            }
          }
          i = j;
          continue;
        }

        // Handle Initial Hamza / Alif-Hamza
        if ((ch === "أ" || ch === "إ" || ch === "ء" || ch === "آ") && i === 0 && !prefix) {
          if (ch === "إ" || vowel === KASRA || vowel === KASRATAN) out += "ই";
          else if (vowel === DAMMA || vowel === DAMMATAN) out += "উ";
          else if (ch === "آ" || hasMaddah) out += "আ~";
          else out += "আ";

          if (vowel === FATHATAN) out += "ন";
          else if (vowel === DAMMATAN) out += "ন";
          else if (vowel === KASRATAN) out += "ন";
          i = j;
          continue;
        }

        // Base consonant sound
        let baseBn = consMap[ch] || "";
        if (ch === "و" && i === 0 && !prefix) baseBn = "ওয়া";
        if (ch === "ي" && i === 0 && !prefix) baseBn = "ইয়া";
        if (ch === "ع") {
          if (vowel === KASRA || vowel === KASRATAN) baseBn = "ই'";
          else if (vowel === DAMMA || vowel === DAMMATAN) baseBn = "উ'";
          else baseBn = "আ'";
        }

        // Double consonant if Shadda
        if (hasShadda && baseBn) {
          baseBn = baseBn + baseBn;
        }

        // Check next char for long vowels (ا, ي, و)
        const nextCh = chars[j] || "";
        const nextNextCh = chars[j + 1] || "";
        const nextHasVowel = [FATHA, DAMMA, KASRA, SHADDA, FATHATAN, DAMMATAN, KASRATAN].includes(nextNextCh);

        // Apply vowel / kar
        if (ch === "و" && i === 0 && !prefix && (vowel === FATHA || !vowel)) {
          out += "ওয়া";
        } else if (ch === "ي" && i === 0 && !prefix && vowel === FATHA) {
          out += "ইয়া";
        } else if (ch === "ع") {
          out += baseBn;
          if (hasKhanjarAlif || (nextCh === "ا" && !nextHasVowel)) out += "-";
          if (vowel === FATHATAN || vowel === DAMMATAN || vowel === KASRATAN) out += "ন";
        } else if (vowel === FATHA) {
          if (baseBn.endsWith("া")) {
            out += baseBn;
          } else if (nextCh === "ا" && !nextHasVowel) {
            out += baseBn + "া-";
            j++; // consume elongation alif
          } else if (hasKhanjarAlif) {
            out += baseBn + "া-";
          } else {
            out += baseBn;
          }
        } else if (vowel === FATHATAN) {
          out += baseBn + "ান";
        } else if (vowel === KASRA) {
          if (nextCh === "ي" && !nextHasVowel) {
            out += baseBn + "ী";
            j++; // consume elongation ya
          } else {
            out += baseBn + "ি";
          }
        } else if (vowel === KASRATAN) {
          out += baseBn + "িন";
        } else if (vowel === DAMMA) {
          if (nextCh === "و" && !nextHasVowel) {
            out += baseBn + "ূ";
            j++; // consume elongation waw
          } else {
            out += baseBn + "ু";
          }
        } else if (vowel === DAMMATAN) {
          out += baseBn + "ুন";
        } else if (hasKhanjarAlif) {
          out += baseBn + "া-";
        } else if (hasSukun) {
          out += baseBn;
        } else {
          // Silent trailing letter or bare consonant
          if (ch === "و" && out.endsWith("ূ")) {
            // already consumed
          } else if (ch === "ي" && out.endsWith("ী")) {
            // already consumed
          } else if (ch === "ى") {
            out += "া-";
          } else {
            out += baseBn;
          }
        }

        if (hasMaddah && !out.endsWith("~")) {
          out += "~";
        }

        i = j;
      }

      // Clean up awkward vowel combinations
      out = out
        .replace(/াা/g, "া")
        .replace(/িী/g, "ী")
        .replace(/ুূ/g, "ূ")
        .replace(/ওু/g, "উ")
        .replace(/ওি/g, "উই")
        .replace(/ইয়ি/g, "ই")
        .replace(/ইয়ু/g, "ইউ");

      return out;
    }


    // Fetch Surah Data (Checks Memory Cache -> IndexedDB Offline Store -> Online API)
    // নিয়ম: আসল ডেটা না পেলে কখনো বানানো আরবি/অনুবাদ/তাফসীর দেখানো বা সেভ করা হবে না।
    const missingSurahs = new Set();
    // আগের ভার্সনে অফলাইনে সেভ হয়ে যাওয়া নকল (placeholder) লেখা চেনার চিহ্ন
    const OLD_PLACEHOLDER = "অনলাইনে একবার খুললে অফলাইনে সেভ হয়ে যাবে";
    const OLD_FAKE_TAFSIR = /এই আয়াতে (মহান )?আল্লাহ তাআলার? (একত্ববাদ|মুমিনদের জন্য হেদায়েত)/;
    const NO_TAFSIR = "এই আয়াতের তাফসীর সেভ করা নেই।";

    function missingVerse(surahNum, a) {
      const hList = HADITH_BANK[surahNum] || HADITH_BANK.default;
      return {
        arabic: "",
        pronunciation: "—",
        translation: "এই আয়াতের লেখা এখনো ফোনে সেভ হয়নি। ইন্টারনেট চালু করে সূরাটি একবার খুলুন অথবা \"ডাউনলোড\" ট্যাব থেকে সেভ করুন।",
        tafsir: NO_TAFSIR,
        hadith: hList[(a - 1) % hList.length]
      };
    }

    async function loadSurahData(surahNum) {
      if (state.cache[surahNum]) {
        return state.cache[surahNum];
      }
      const surahMeta = SURAHS[surahNum - 1];

      // 1. Check IndexedDB Offline Storage first
      const dbVerses = await getSurahFromDB(surahNum);
      if (dbVerses && Object.keys(dbVerses).length >= surahMeta.ayahs &&
          !Object.values(dbVerses).some(v => !v || !v.arabic || String(v.translation).includes(OLD_PLACEHOLDER))) {
        let upgraded = false;
        Object.keys(dbVerses).forEach(k => {
          const v = dbVerses[k];
          if (!v.pronunciation || /[a-zA-Z]/.test(v.pronunciation)) {
            v.pronunciation = arabicToBanglaPronunciation(v.arabic);
            upgraded = true;
          }
          if (OLD_FAKE_TAFSIR.test(v.tafsir || "") && !BUILTIN_OFFLINE_DATA[`${surahNum}:${k}`]) {
            v.tafsir = NO_TAFSIR;
            upgraded = true;
          }
        });
        if (upgraded) {
          saveSurahToDB(surahNum, dbVerses);
        }
        state.cache[surahNum] = dbVerses;
        state.savedSurahsSet.add(surahNum);
        missingSurahs.delete(surahNum);
        return dbVerses;
      }

      const versesMap = {};
      let complete = false;

      if (navigator.onLine) {
        try {
          const [quranRes, tafsirRes] = await Promise.all([
            fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,bn.bengali,en.transliteration`),
            fetch(`https://api.quranenc.com/api/v1/translation/sura/bengali_mokhtasar/${surahNum}`).catch(() => null)
          ]);

          const quranJson = await quranRes.json();
          let tafsirList = [];
          if (tafsirRes && tafsirRes.ok) {
            const tJson = await tafsirRes.json().catch(() => ({}));
            tafsirList = tJson.result || [];
          }

          if (quranJson.code === 200 && Array.isArray(quranJson.data)) {
            const arAyahs = quranJson.data[0].ayahs;
            const bnAyahs = quranJson.data[1].ayahs;

            arAyahs.forEach((item, idx) => {
              const aNum = item.numberInSurah;
              const tItem = tafsirList.find(t => Number(t.aya) === aNum);
              const hList = HADITH_BANK[surahNum] || HADITH_BANK.default;
              const tText = tItem ? (tItem.translation || tItem.footnotes || "") : "";

              versesMap[aNum] = {
                arabic: item.text,
                pronunciation: arabicToBanglaPronunciation(item.text),
                translation: `${bnAyahs[idx].text} [${toBnNum(aNum)}]`,
                tafsir: tText ? `[${toBnNum(aNum)}] আল-মুখতাসার (QuranEnc): ${tText}` : NO_TAFSIR,
                hadith: hList[idx % hList.length]
              };
            });
            complete = arAyahs.length >= surahMeta.ayahs;
          }
        } catch (err) {
          // নেটওয়ার্ক সমস্যা: নিচে সেভ-না-থাকা বার্তা দেখানো হবে
        }
      }

      // অ্যাপে আগে থেকে থাকা (built-in) আয়াত অগ্রাধিকার পাবে
      let missing = 0;
      for (let a = 1; a <= surahMeta.ayahs; a++) {
        const built = BUILTIN_OFFLINE_DATA[`${surahNum}:${a}`];
        if (built) versesMap[a] = Object.assign({}, built);
        else if (!versesMap[a]) {
          versesMap[a] = missingVerse(surahNum, a);
          missing++;
        }
      }

      if (complete || missing === 0) {
        missingSurahs.delete(surahNum);
        state.cache[surahNum] = versesMap;
        // Automatically persist fetched Surah in IndexedDB for offline access
        await saveSurahToDB(surahNum, versesMap);
        state.savedSurahsSet.add(surahNum);
        refreshOfflineStatsUI();
      } else {
        missingSurahs.add(surahNum); // ক্যাশে রাখা হয় না, তাই অনলাইনে এলে আবার চেষ্টা হবে
      }
      return versesMap;
    }

    // Audio Playback Engine (Mishary Rashid Alafasy)
    const audioEl = document.getElementById("quranAudioPlayer");

    function updatePlayButtonIcon(isPlaying) {
      state.isAudioPlaying = isPlaying;
      const playSvg = document.getElementById("playIconSvg");
      const fsBtn = document.getElementById("fsAudioBtn");
      if (isPlaying) {
        playSvg.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
        fsBtn.textContent = "❚❚ পজ";
        fsBtn.classList.add("active");
      } else {
        playSvg.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
        fsBtn.textContent = "▶ প্লে";
        fsBtn.classList.remove("active");
      }
    }

    function formatTimeSec(sec) {
      if (!isFinite(sec) || sec < 0) return "00:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    async function prepareAyahAudio(autoPlay = false) {
      const surahMeta = SURAHS[state.surah - 1];
      document.getElementById("audioStatusLabel").textContent =
        `সূরা ${surahMeta.bn} • আয়াত ${toBnNum(state.ayah)}`;
      document.getElementById("audioProgressFill").style.width = "0%";
      document.getElementById("audioTimeLabel").textContent = "00:00 / 00:00";

      if (state.activeAudioBlobUrl) {
        URL.revokeObjectURL(state.activeAudioBlobUrl);
        state.activeAudioBlobUrl = null;
      }

      const audioInfo = await getAudioSourceForAyah(state.surah, state.ayah, true);
      if (audioInfo.isOffline) {
        state.activeAudioBlobUrl = audioInfo.src;
      }
      audioEl.dataset.fallbackSrc = audioInfo.fallbackSrc || "";
      audioEl.dataset.triedFallback = "0";
      audioEl.src = audioInfo.src;
      audioEl.playbackRate = state.settings.playbackRate;
      updateAudioOfflineBadge();

      if (autoPlay) {
        try {
          await audioEl.play();
          updatePlayButtonIcon(true);
        } catch (err) {
          updatePlayButtonIcon(false);
          if (!navigator.onLine && !audioInfo.isOffline) {
            showToast("অফলাইনে শুনতে সেটিংস থেকে সূরাটি ডাউনলোড করুন");
          }
        }
      } else {
        updatePlayButtonIcon(false);
      }
    }

    audioEl.addEventListener("error", () => {
      if (audioEl.dataset.triedFallback === "0" && audioEl.dataset.fallbackSrc) {
        audioEl.dataset.triedFallback = "1";
        audioEl.src = audioEl.dataset.fallbackSrc;
        if (state.isAudioPlaying) {
          audioEl.play().catch(() => updatePlayButtonIcon(false));
        }
      } else {
        updatePlayButtonIcon(false);
        if (!navigator.onLine) {
          document.getElementById("audioStatusLabel").textContent = "অফলাইন: এই আয়াতের অডিও সেভ করা নেই";
        }
      }
    });


    // Synchronized Word Highlighting, Pronunciation & Translation Scroll with Mishary Audio
    let currentSyncWordCount = 0;
    let lastHighlightedWordIdx = -1;
    let syncRafId = null;
    let currentVersePronFull = "";
    let currentVerseMeanFull = "";

    function buildSynchronizedVerseStage(arabicRaw, pronunciationText, translationText) {
      const flowEl = document.getElementById("syncWordsFlow");
      const meanEl = document.getElementById("syncMeaningLine");
      if (!flowEl || !meanEl) return;

      currentVersePronFull = pronunciationText || "";
      currentVerseMeanFull = translationText || "";

      const cleanedAr = (arabicRaw || "")
        .replace(/[ۖۗۘۙۚۛۜ۞۩۝]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const arWords = cleanedAr ? cleanedAr.split(" ") : [];

      const cleanedPron = currentVersePronFull.replace(/[।.]/g, "").trim();
      const bnWords = cleanedPron ? cleanedPron.split(/\s+/) : [];

      currentSyncWordCount = arWords.length;
      lastHighlightedWordIdx = -1;

      flowEl.innerHTML = arWords.map((w, idx) => {
        const wordBn = bnWords[idx] || convertArabicWordToBangla(w);
        return `
          <div class="sync-word-chip" data-word-idx="${idx}">
            <span class="sync-word-ar">${formatArabicWithHighlight(w)}</span>
            <span class="sync-word-bn">${wordBn}</span>
          </div>
        `;
      }).join("");

      meanEl.textContent = `অর্থ: ${currentVerseMeanFull}`;
      const pctLabel = document.getElementById("syncProgressPercent");
      if (pctLabel) pctLabel.textContent = "০%";

      const trackWin = document.getElementById("syncTrackWindow");
      if (trackWin) trackWin.scrollTop = 0;

      const stage = document.getElementById("liveSyncStage");
      if (stage) stage.style.transform = "translateY(0)";
    }

    function updateAudioWordSync() {
      const stage = document.getElementById("liveSyncStage");
      const pctLabel = document.getElementById("syncProgressPercent");
      const trackWin = document.getElementById("syncTrackWindow");
      const meanEl = document.getElementById("syncMeaningLine");
      const chips = document.querySelectorAll("#syncWordsFlow .sync-word-chip");
      if (!chips.length) return;

      const isPlaying = !audioEl.paused && !audioEl.ended;
      if (stage) stage.classList.toggle("is-speaking", isPlaying);

      const duration = (audioEl.duration && isFinite(audioEl.duration) && audioEl.duration > 0)
        ? audioEl.duration
        : Math.max(3, chips.length * 0.75);

      const ratio = Math.max(0, Math.min(0.9999, audioEl.currentTime / duration));
      const pct = Math.round(ratio * 100);
      if (pctLabel) pctLabel.textContent = `${toBnNum(pct)}%`;

      const activeIdx = Math.min(chips.length - 1, Math.floor(ratio * chips.length));
      if (activeIdx !== lastHighlightedWordIdx) {
        lastHighlightedWordIdx = activeIdx;

        chips.forEach((chip, i) => {
          chip.classList.toggle("active-word", i === activeIdx);
        });

        const activeChip = chips[activeIdx];
        if (activeChip && trackWin) {
          const chipRelTop = activeChip.getBoundingClientRect().top - trackWin.getBoundingClientRect().top + trackWin.scrollTop;
          const desiredScroll = Math.max(0, chipRelTop - trackWin.clientHeight * 0.3);
          trackWin.scrollTo({ top: desiredScroll, behavior: "smooth" });
        }

        // Scroll pronunciation & translation text smoothly inside their containers as audio progresses
        if (meanEl && currentVerseMeanFull) {
          const meanWords = currentVerseMeanFull.split(/\s+/);
          const mIdx = Math.min(meanWords.length - 1, Math.floor(ratio * meanWords.length));
          const highlightedMean = meanWords.map((mw, idx) =>
            idx === mIdx ? `<strong style="color:var(--accent-gold); text-decoration:underline;">${mw}</strong>` : mw
          ).join(" ");
          meanEl.innerHTML = `অর্থ: ${highlightedMean}`;
        }

        // Smooth upward scroll of the reading stage & page as audio advances
        if (stage && isPlaying) {
          const liftPx = Math.round(ratio * 10);
          stage.style.transform = `translateY(-${liftPx}px)`;
        }
      }
    }

    function startSyncRafLoop() {
      cancelAnimationFrame(syncRafId);
      function tick() {
        updateAudioWordSync();
        if (!audioEl.paused && !audioEl.ended) {
          syncRafId = requestAnimationFrame(tick);
        }
      }
      syncRafId = requestAnimationFrame(tick);
    }

    audioEl.addEventListener("timeupdate", () => {
      updateAudioWordSync();
      const pct = audioEl.duration ? (audioEl.currentTime / audioEl.duration) * 100 : 0;
      document.getElementById("audioProgressFill").style.width = `${pct}%`;
      document.getElementById("audioTimeLabel").textContent =
        `${formatTimeSec(audioEl.currentTime)} / ${formatTimeSec(audioEl.duration)}`;
    });

    audioEl.addEventListener("play", () => {
      const stage = document.getElementById("liveSyncStage");
      if (stage) stage.classList.add("is-speaking");
      startSyncRafLoop();
    });
    audioEl.addEventListener("pause", () => {
      cancelAnimationFrame(syncRafId);
      const stage = document.getElementById("liveSyncStage");
      if (stage) {
        stage.classList.remove("is-speaking");
        stage.style.transform = "translateY(0)";
      }
    });

        audioEl.addEventListener("ended", () => {
      if (state.settings.repeatAyah) {
        audioEl.currentTime = 0;
        audioEl.play().catch(() => updatePlayButtonIcon(false));
        return;
      }
      if (state.settings.autoPlayNext) {
        const surahMeta = SURAHS[state.surah - 1];
        if (state.ayah < surahMeta.ayahs) {
          goToAyah(state.surah, state.ayah + 1, "left", true);
        } else if (state.surah < 114) {
          goToAyah(state.surah + 1, 1, "left", true);
        } else {
          updatePlayButtonIcon(false);
        }
      } else {
        updatePlayButtonIcon(false);
      }
    });

    async function toggleAudioPlayback() {
      if (!audioEl.src) {
        await prepareAyahAudio(true);
        return;
      }
      if (audioEl.paused) {
        try {
          await audioEl.play();
          updatePlayButtonIcon(true);
        } catch (e) {
          await prepareAyahAudio(true);
        }
      } else {
        audioEl.pause();
        updatePlayButtonIcon(false);
      }
    }

    // Render Current Screen
    async function renderCurrentPage(direction = null, autoPlayAudio = false) {
      const surahMeta = SURAHS[state.surah - 1];
      document.getElementById("headerSubtitleText").textContent =
        `সূরাঃ ${surahMeta.bn} • আয়াতঃ ${toBnNum(state.ayah)}/${toBnNum(surahMeta.ayahs)}`;

      document.getElementById("quickSurahSelect").value = state.surah;
      populateAyahDropdown(surahMeta.ayahs, state.ayah);

      document.getElementById("pageCounterLabel").textContent =
        `${toBnNum(state.ayah)} / ${toBnNum(surahMeta.ayahs)} • স্লাইড করুন`;

      document.getElementById("fsSurahInfo").textContent =
        `সূরাঃ ${surahMeta.bn} • আয়াতঃ ${toBnNum(state.ayah)}`;
      document.getElementById("fsPageLabel").textContent =
        `${toBnNum(state.ayah)} / ${toBnNum(surahMeta.ayahs)} • স্লাইড করুন`;
      if (isSyncFullscreenOpen) syncFullscreenLabels();

      const isFirst = state.surah === 1 && state.ayah === 1;
      const isLast = state.surah === 114 && state.ayah === SURAHS[113].ayahs;
      document.getElementById("prevAyahBtn").disabled = isFirst;
      document.getElementById("nextAyahBtn").disabled = isLast;
      document.getElementById("fsPrevBtn").disabled = isFirst;
      document.getElementById("fsNextBtn").disabled = isLast;

      const showBismillah = state.ayah === 1 && state.surah !== 1 && state.surah !== 9;
      document.getElementById("bismillahBanner").style.display = showBismillah ? "block" : "none";
      document.getElementById("fsBismillah").style.display = showBismillah ? "block" : "none";

      updateBookmarkButton();

      const pageCard = document.getElementById("pageCard");
      if (direction) {
        pageCard.classList.remove("slide-left", "slide-right");
        void pageCard.offsetWidth;
        pageCard.classList.add(direction === "left" ? "slide-left" : "slide-right");
      }

      const verses = await loadSurahData(state.surah);
      const data = verses[state.ayah];

      if (data) {
        const formattedArabicHTML = `${formatArabicWithHighlight(data.arabic)} <span class="ayah-end-badge">${toArNum(state.ayah)}</span>`;
        document.getElementById("arabicText").innerHTML = formattedArabicHTML;
        document.getElementById("fsArabicVerse").innerHTML = formattedArabicHTML;
        document.getElementById("fsBanglaText").textContent = data.translation;
        document.getElementById("pronunciationText").textContent = data.pronunciation;
        buildSynchronizedVerseStage(data.arabic, data.pronunciation, data.translation);
        document.getElementById("translationText").textContent = data.translation;
        document.getElementById("tafsirText").textContent = data.tafsir;
        document.getElementById("hadithText").textContent = data.hadith.text;
        document.getElementById("hadithRef").textContent = `সূত্র: ${data.hadith.ref}`;
      }

      const fsAreaEl = document.getElementById("fsContentArea");
      if (fsAreaEl) fsAreaEl.scrollTop = 0;
      localStorage.setItem("quran_last_pos", JSON.stringify({ surah: state.surah, ayah: state.ayah }));
      prepareAyahAudio(autoPlayAudio);
    }

    function goToAyah(targetSurah, targetAyah, direction = null, autoPlayAudio = false) {
      const sMeta = SURAHS[targetSurah - 1];
      if (!sMeta) return;
      state.surah = targetSurah;
      state.ayah = Math.max(1, Math.min(targetAyah, sMeta.ayahs));
      renderCurrentPage(direction, autoPlayAudio);
      if (!state.isFullscreenArabic) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    function stepNext() {
      const sMeta = SURAHS[state.surah - 1];
      const keepPlaying = state.isAudioPlaying;
      if (state.ayah < sMeta.ayahs) {
        goToAyah(state.surah, state.ayah + 1, "left", keepPlaying);
      } else if (state.surah < 114) {
        goToAyah(state.surah + 1, 1, "left", keepPlaying);
        showToast(`সূরা ${SURAHS[state.surah - 1].bn}`);
      }
    }

    function stepPrev() {
      const keepPlaying = state.isAudioPlaying;
      if (state.ayah > 1) {
        goToAyah(state.surah, state.ayah - 1, "right", keepPlaying);
      } else if (state.surah > 1) {
        const prevSurah = SURAHS[state.surah - 2];
        goToAyah(prevSurah.n, prevSurah.ayahs, "right", keepPlaying);
        showToast(`সূরা ${prevSurah.bn}`);
      }
    }

    // Fullscreen Arabic Reading Mode Controls (with Auto-Hide & Manual Hide/Show Toggle)
    let fsAutoHideTimer = null;

    function setFullscreenBarsHidden(hidden) {
      const modal = document.getElementById("fsArabicModal");
      if (!modal) return;
      modal.classList.toggle("fs-bars-hidden", Boolean(hidden));
    }

    function scheduleFsAutoHide(delayMs = 2600) {
      clearTimeout(fsAutoHideTimer);
      fsAutoHideTimer = setTimeout(() => {
        if (state.isFullscreenArabic) {
          setFullscreenBarsHidden(true);
        }
      }, delayMs);
    }

    function openFullscreenArabic() {
      state.isFullscreenArabic = true;
      const modal = document.getElementById("fsArabicModal");
      modal.classList.add("open");
      setFullscreenBarsHidden(false);
      const fsArea = document.getElementById("fsContentArea");
      if (fsArea) fsArea.scrollTop = 0;
      scheduleFsAutoHide(2600);
    }

    function closeFullscreenArabic() {
      state.isFullscreenArabic = false;
      clearTimeout(fsAutoHideTimer);
      const modal = document.getElementById("fsArabicModal");
      modal.classList.remove("open");
      setFullscreenBarsHidden(false);
    }

    document.getElementById("fsHideBarsBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      clearTimeout(fsAutoHideTimer);
      setFullscreenBarsHidden(true);
      showToast("উপর ও নিচের বার লুকানো হয়েছে");
    });

    document.getElementById("fsShowBarsBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      clearTimeout(fsAutoHideTimer);
      setFullscreenBarsHidden(false);
      showToast("উপর ও নিচের বার দেখানো হচ্ছে");
    });

    (function setupFsReadingAutoHide() {
      const fsArea = document.getElementById("fsContentArea");
      let fsTouchY = 0;

      if (fsArea) {
        fsArea.addEventListener("scroll", () => {
          if (state.isFullscreenArabic) {
            clearTimeout(fsAutoHideTimer);
            setFullscreenBarsHidden(true);
          }
        }, { passive: true });

        fsArea.addEventListener("touchstart", (e) => {
          if (e.touches && e.touches.length === 1) {
            fsTouchY = e.touches[0].clientY;
          }
        }, { passive: true });

        fsArea.addEventListener("touchmove", (e) => {
          if (e.touches && e.touches.length === 1 && state.isFullscreenArabic) {
            const dy = Math.abs(e.touches[0].clientY - fsTouchY);
            if (dy > 10) {
              clearTimeout(fsAutoHideTimer);
              setFullscreenBarsHidden(true);
            }
          }
        }, { passive: true });

        fsArea.addEventListener("wheel", (e) => {
          if (state.isFullscreenArabic && Math.abs(e.deltaY) > 4) {
            clearTimeout(fsAutoHideTimer);
            setFullscreenBarsHidden(true);
          }
        }, { passive: true });
      }
    })();

    document.getElementById("sectionArabic").addEventListener("click", openFullscreenArabic);
    document.getElementById("fsOpenChipBtn").addEventListener("click", openFullscreenArabic);

    // Separate Fullscreen Modals:
    // 1) Double-tap/click on #liveSyncStage opens ONLY the Live Sync Fullscreen Modal
    // 2) Tap on Red Box (#fsRedVerseBox) opens ONLY the FS Arabic Reading Mode
    let isSyncFullscreenOpen = false;

    function syncFullscreenLabels() {
      const sMeta = SURAHS[state.surah - 1];
      const infoEl = document.getElementById("syncFsSurahInfo");
      const lblEl = document.getElementById("syncFsPageLabel");
      if (infoEl) infoEl.textContent = `লাইভ সিঙ্ক • সূরাঃ ${sMeta.bn} • আয়াতঃ ${toBnNum(state.ayah)}`;
      if (lblEl) lblEl.textContent = `${toBnNum(state.ayah)} / ${toBnNum(sMeta.ayahs)}`;
      const audioBtn = document.getElementById("syncFsAudioBtn");
      if (audioBtn) {
        audioBtn.textContent = state.isAudioPlaying ? "❚❚ পজ" : "▶ প্লে";
        audioBtn.classList.toggle("active", state.isAudioPlaying);
      }
    }

    function openSyncFullscreen() {
      const modal = document.getElementById("syncFullscreenModal");
      const fsBody = document.getElementById("syncFsBody");
      const trackWin = document.getElementById("syncTrackWindow");
      const inner = document.getElementById("syncStageInner");
      if (!modal || !fsBody || !trackWin || !inner) return;
      isSyncFullscreenOpen = true;
      fsBody.appendChild(inner);
      fsBody.scrollTop = 0;
      trackWin.scrollTop = 0;
      syncFullscreenLabels();
      modal.classList.add("open");
    }

    function closeSyncFullscreen() {
      const modal = document.getElementById("syncFullscreenModal");
      const fsBody = document.getElementById("syncFsBody");
      const liveStage = document.getElementById("liveSyncStage");
      const trackWin = document.getElementById("syncTrackWindow");
      if (!modal) return;
      isSyncFullscreenOpen = false;
      modal.classList.remove("open");
      if (fsBody) fsBody.scrollTop = 0;
      if (trackWin) trackWin.scrollTop = 0;
      const inner = document.getElementById("syncStageInner");
      if (liveStage && inner && inner.parentElement !== liveStage) {
        liveStage.appendChild(inner);
      }
    }

    (function setupSeparateFullscreenTriggers() {
      const syncEl = document.getElementById("liveSyncStage");
      if (syncEl) {
        let lastTapTime = 0;
        syncEl.addEventListener("dblclick", (e) => {
          e.preventDefault();
          openSyncFullscreen();
        });
        syncEl.addEventListener("touchend", (e) => {
          if (e.changedTouches && e.changedTouches.length === 1) {
            const now = Date.now();
            if (now - lastTapTime < 340) {
              lastTapTime = 0;
              openSyncFullscreen();
            } else {
              lastTapTime = now;
            }
          }
        }, { passive: true });
      }

      const redBox = document.getElementById("fsRedVerseBox");
      if (redBox) {
        redBox.style.cursor = "pointer";
        redBox.addEventListener("click", (e) => {
          e.stopPropagation();
          openFullscreenArabic();
        });
      }

      const closeSyncBtn = document.getElementById("syncFsCloseBtn");
      if (closeSyncBtn) closeSyncBtn.addEventListener("click", closeSyncFullscreen);

      const syncAudioBtn = document.getElementById("syncFsAudioBtn");
      if (syncAudioBtn) {
        syncAudioBtn.addEventListener("click", async () => {
          await toggleAudioPlayback();
          syncFullscreenLabels();
        });
      }

      const syncPrevBtn = document.getElementById("syncFsPrevBtn");
      if (syncPrevBtn) {
        syncPrevBtn.addEventListener("click", () => {
          stepPrev();
          syncFullscreenLabels();
        });
      }

      const syncNextBtn = document.getElementById("syncFsNextBtn");
      if (syncNextBtn) {
        syncNextBtn.addEventListener("click", () => {
          stepNext();
          syncFullscreenLabels();
        });
      }

      const syncUpBtn = document.getElementById("syncFsFontUpBtn");
      if (syncUpBtn) {
        syncUpBtn.addEventListener("click", () => {
          state.settings.arabicSize = Math.min(76, state.settings.arabicSize + 4);
          saveSettings();
          applySettingsUI();
        });
      }

      const syncDownBtn = document.getElementById("syncFsFontDownBtn");
      if (syncDownBtn) {
        syncDownBtn.addEventListener("click", () => {
          state.settings.arabicSize = Math.max(30, state.settings.arabicSize - 4);
          saveSettings();
          applySettingsUI();
        });
      }
    })();

    document.getElementById("fsCloseBtn").addEventListener("click", closeFullscreenArabic);
    document.getElementById("fsPrevBtn").addEventListener("click", stepPrev);
    document.getElementById("fsNextBtn").addEventListener("click", stepNext);
    document.getElementById("fsAudioBtn").addEventListener("click", toggleAudioPlayback);

    document.getElementById("fsFontUpBtn").addEventListener("click", () => {
      state.settings.fsArabicSize = Math.min(88, state.settings.fsArabicSize + 4);
      saveSettings();
      applySettingsUI();
    });

    document.getElementById("fsFontDownBtn").addEventListener("click", () => {
      state.settings.fsArabicSize = Math.max(32, state.settings.fsArabicSize - 4);
      saveSettings();
      applySettingsUI();
    });

    // Audio Bar Event Listeners
    document.getElementById("audioPlayBtn").addEventListener("click", toggleAudioPlayback);

    document.getElementById("autoPlayNextBtn").addEventListener("click", () => {
      state.settings.autoPlayNext = !state.settings.autoPlayNext;
      saveSettings();
      applySettingsUI();
      showToast(state.settings.autoPlayNext ? "অটো পরবর্তী আয়াত চালু" : "অটো পরবর্তী আয়াত বন্ধ");
    });

    document.getElementById("repeatAyahBtn").addEventListener("click", () => {
      state.settings.repeatAyah = !state.settings.repeatAyah;
      saveSettings();
      applySettingsUI();
      showToast(state.settings.repeatAyah ? "আয়াত রিপিট চালু" : "আয়াত রিপিট বন্ধ");
    });

    document.getElementById("speedBtn").addEventListener("click", () => {
      const speeds = [0.75, 1.0, 1.25, 1.5];
      const nextIdx = (speeds.indexOf(state.settings.playbackRate) + 1) % speeds.length;
      state.settings.playbackRate = speeds[nextIdx];
      saveSettings();
      applySettingsUI();
    });

    document.getElementById("audioProgressWrap").addEventListener("click", (e) => {
      if (!audioEl.duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audioEl.currentTime = ratio * audioEl.duration;
    });

    // Offline Download Manager Logic
    let badSurahsPurged = false;
    async function purgeBadSurahs() {
      if (badSurahsPurged) return;
      badSurahsPurged = true;
      try {
        const db = await openOfflineDB();
        if (!db) return;
        await new Promise((resolve) => {
          const tx = db.transaction(STORE_SURAHS, "readwrite");
          const req = tx.objectStore(STORE_SURAHS).openCursor();
          req.onsuccess = () => {
            const cur = req.result;
            if (!cur) return;
            const verses = Object.values(cur.value.verses || {});
            if (!verses.length || verses.some(v => !v || !v.arabic || String(v.translation).includes(OLD_PLACEHOLDER))) cur.delete();
            cur.continue();
          };
          tx.oncomplete = tx.onerror = tx.onabort = resolve;
        });
      } catch (e) {}
    }

    async function refreshOfflineStatsUI() {
      await purgeBadSurahs();
      const keys = await getSavedSurahNumbers();
      keys.forEach(k => state.savedSurahsSet.add(Number(k)));
      document.getElementById("offlineStatsText").textContent =
        `অফলাইনে সংরক্ষিত সূরা: ${toBnNum(state.savedSurahsSet.size)} / ১১৪ টি`;
    }

    document.getElementById("downloadCurrentSurahBtn").addEventListener("click", async () => {
      if (!navigator.onLine) {
        showToast("ডাউনলোডের জন্য ইন্টারনেট সংযোগ প্রয়োজন");
        return;
      }
      const btn = document.getElementById("downloadCurrentSurahBtn");
      const bar = document.getElementById("offlineProgressBar");
      const fill = document.getElementById("offlineProgressFill");
      const status = document.getElementById("offlineDownloadStatus");
      const surahNum = state.surah;
      const surahMeta = SURAHS[surahNum - 1];

      btn.disabled = true;
      bar.style.display = "block";
      fill.style.width = "5%";
      status.textContent = `সূরা ${surahMeta.bn} এর টেক্সট সংরক্ষণ হচ্ছে...`;

      await loadSurahData(surahNum);

      const cache = "caches" in window ? await caches.open(AUDIO_CACHE_NAME) : null;
      let done = 0, failed = 0;

      for (let a = 1; a <= surahMeta.ayahs; a++) {
        const urls = getAlafasyAudioUrls(surahNum, a);
        const cacheKey = `https://offline-quran.local/alafasy/${pad3(surahNum)}${pad3(a)}.mp3`;
        if (cache) {
          const existing = await cache.match(cacheKey);
          if (!existing) {
            try {
              let resp = await fetch(urls[0]);
              if (!resp.ok) resp = await fetch(urls[1]);
              if (resp.ok) await cache.put(cacheKey, resp);
              else failed++;
            } catch (e) { failed++; }
          }
        } else failed++;
        done++;
        const pct = Math.round((done / surahMeta.ayahs) * 100);
        fill.style.width = `${pct}%`;
        status.textContent = `অডিও ডাউনলোড হচ্ছে: ${toBnNum(done)} / ${toBnNum(surahMeta.ayahs)} আয়াত (${toBnNum(pct)}%)`;
      }

      btn.disabled = false;
      if (failed || missingSurahs.has(surahNum)) {
        status.textContent = `সূরা ${surahMeta.bn} পুরো সেভ হয়নি${failed ? ` (${toBnNum(failed)} আয়াতের অডিও বাকি)` : ""}। ইন্টারনেট ঠিক থাকলে আবার চাপুন।`;
        updateAudioOfflineBadge();
        refreshOfflineStatsUI();
        return;
      }
      status.textContent = `✓ সূরা ${surahMeta.bn} সম্পূর্ণভাবে অফলাইনে সেভ হয়েছে!`;
      updateAudioOfflineBadge();
      refreshOfflineStatsUI();
      renderSurahList(document.getElementById("surahSearchInput").value);
      showToast(`সূরা ${surahMeta.bn} অফলাইনে সংরক্ষিত!`);
    });

    document.getElementById("downloadAllTextBtn").addEventListener("click", async () => {
      if (!navigator.onLine) {
        showToast("ডাউনলোডের জন্য ইন্টারনেট সংযোগ প্রয়োজন");
        return;
      }
      const btn = document.getElementById("downloadAllTextBtn");
      const bar = document.getElementById("offlineProgressBar");
      const fill = document.getElementById("offlineProgressFill");
      const status = document.getElementById("offlineDownloadStatus");

      btn.disabled = true;
      bar.style.display = "block";

      for (let s = 1; s <= 114; s++) {
        await loadSurahData(s);
        const pct = Math.round((s / 114) * 100);
        fill.style.width = `${pct}%`;
        status.textContent = `সম্পূর্ণ কুরআন টেক্সট সেভ হচ্ছে: ${toBnNum(s)} / ১১৪ সূরা (${toBnNum(pct)}%)`;
      }

      btn.disabled = false;
      refreshOfflineStatsUI();
      renderSurahList(document.getElementById("surahSearchInput").value);
      if (missingSurahs.size) {
        status.textContent = `${toBnNum(missingSurahs.size)} টি সূরা সেভ হয়নি। ইন্টারনেট ঠিক থাকলে আবার চাপুন।`;
        return;
      }
      status.textContent = "✓ সম্পূর্ণ ১১৪ সূরার আরবি, অনুবাদ ও তাফসীর অফলাইনে সেভ হয়েছে!";
      showToast("সম্পূর্ণ ১১৪ সূরা অফলাইনে সেভ হয়েছে!");
    });

    // Touch Swipe Gesture Handler (Main Screen & Fullscreen Modal)
    function attachHorizontalSwipe(element) {
      let touchStartX = 0;
      let touchStartY = 0;

      element.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      element.addEventListener("touchend", (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;

        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) {
            stepNext();
          } else {
            stepPrev();
          }
        }
      }, { passive: true });
    }

    attachHorizontalSwipe(document.getElementById("readerViewport"));
    attachHorizontalSwipe(document.getElementById("fsArabicModal"));

    // Keyboard Navigation
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "Escape" && state.isFullscreenArabic) {
        closeFullscreenArabic();
      } else if (e.key === "ArrowRight") {
        stepNext();
      } else if (e.key === "ArrowLeft") {
        stepPrev();
      } else if (e.key === " ") {
        e.preventDefault();
        toggleAudioPlayback();
      }
    });

    // Populate Surah & Ayah Selectors
    function populateSurahSelectors() {
      const quickSelect = document.getElementById("quickSurahSelect");
      quickSelect.innerHTML = SURAHS.map(s =>
        `<option value="${s.n}">${toBnNum(s.n)}. ${s.bn} (${toBnNum(s.ayahs)} আয়াত)</option>`
      ).join("");
      renderSurahList("");
    }

    function populateAyahDropdown(totalAyahs, activeAyah) {
      const ayahSelect = document.getElementById("quickAyahSelect");
      let html = "";
      for (let i = 1; i <= totalAyahs; i++) {
        html += `<option value="${i}" ${i === activeAyah ? "selected" : ""}>আয়াত ${toBnNum(i)}</option>`;
      }
      ayahSelect.innerHTML = html;
    }

    function renderSurahList(query) {
      const q = query.trim().toLowerCase();
      const listContainer = document.getElementById("surahListContainer");
      const filtered = SURAHS.filter(s =>
        s.bn.toLowerCase().includes(q) ||
        s.ar.includes(q) ||
        String(s.n) === q ||
        toBnNum(s.n) === q
      );

      listContainer.innerHTML = filtered.map(s => {
        const isSaved = state.savedSurahsSet.has(s.n);
        return `
          <div class="surah-item ${s.n === state.surah ? "active" : ""}" data-surah="${s.n}">
            <div class="surah-num-badge">${toBnNum(s.n)}</div>
            <div class="surah-info">
              <div class="surah-bn-name">${s.bn}</div>
              <div class="surah-meta">
                <span>${s.type} • আয়াত সংখ্যাঃ ${toBnNum(s.ayahs)}</span>
                ${isSaved ? '<span class="offline-check-tag">✓ অফলাইন</span>' : ''}
              </div>
            </div>
            <div class="surah-ar-name">${s.ar}</div>
          </div>
        `;
      }).join("");

      listContainer.querySelectorAll(".surah-item").forEach(el => {
        el.addEventListener("click", () => {
          const sNum = Number(el.dataset.surah);
          closeDrawers();
          openReaderView();
          goToAyah(sNum, 1, "left", false);
        });
      });
    }

    // Bookmarks
    function updateBookmarkButton() {
      const key = `${state.surah}:${state.ayah}`;
      const isSaved = state.bookmarks.includes(key);
      const btn = document.getElementById("bookmarkBtn");
      btn.classList.toggle("active", isSaved);
      btn.textContent = isSaved ? "★" : "☆";
      renderBookmarkList();
    }

    function toggleBookmark() {
      const key = `${state.surah}:${state.ayah}`;
      const idx = state.bookmarks.indexOf(key);
      if (idx >= 0) {
        state.bookmarks.splice(idx, 1);
        showToast("বুকমার্ক সরানো হয়েছে");
      } else {
        state.bookmarks.unshift(key);
        showToast("বুকমার্কে সংরক্ষিত হয়েছে");
      }
      localStorage.setItem("quran_bookmarks_v1", JSON.stringify(state.bookmarks));
      updateBookmarkButton();
    }

    function renderBookmarkList() {
      const container = document.getElementById("bookmarkListContainer");
      if (!state.bookmarks.length) {
        container.textContent = "কোনো বুকমার্ক নেই";
        return;
      }
      container.innerHTML = state.bookmarks.map(key => {
        const [s, a] = key.split(":").map(Number);
        const sMeta = SURAHS[s - 1];
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border-subtle);">
            <button style="background:none; border:none; color:var(--text-primary); font-family:inherit; font-size:14px; cursor:pointer; text-align:left;" onclick="jumpBookmark(${s}, ${a})">
              সূরা ${sMeta.bn} — আয়াত ${toBnNum(a)}
            </button>
            <span style="color:var(--accent-gold); font-size:12px;">পড়ুন →</span>
          </div>
        `;
      }).join("");
    }

    window.jumpBookmark = function(s, a) {
      closeDrawers();
      openReaderView();
      goToAyah(s, a, "left", false);
    };

    // পড়া ট্যাব: মূল মেনু থেকে রিডার খোলা
    function openReaderView() {
      if (window.__quranTabs) window.__quranTabs.showReader();
    }
    document.getElementById("resumeBtn").addEventListener("click", () => {
      closeDrawers();
      openReaderView();
      goToAyah(state.surah, state.ayah, null, false);
    });

    // Drawers Control
    function openDrawer(drawerId) {
      document.getElementById("drawerBackdrop").classList.add("open");
      document.getElementById(drawerId).classList.add("open");
      if (window.__quranTabs) window.__quranTabs.pushView(); // ফোনের ব্যাক বাটনে ড্রয়ার বন্ধ হবে
      if (drawerId === "surahDrawer") {
        renderSurahList(document.getElementById("surahSearchInput").value);
        document.getElementById("resumeBtn").textContent =
          `▶ শেষ পড়া: সূরা ${SURAHS[state.surah - 1].bn} • আয়াত ${toBnNum(state.ayah)}`;
      } else if (drawerId === "settingsDrawer") {
        refreshOfflineStatsUI();
      }
    }

    function closeDrawers() {
      document.getElementById("drawerBackdrop").classList.remove("open");
      document.getElementById("surahDrawer").classList.remove("open");
      document.getElementById("settingsDrawer").classList.remove("open");
    }

    // Event Bindings
    document.getElementById("openSurahBtn").addEventListener("click", () => {
      // রিডারে থাকলে ← বাটন মূল মেনুতে ফেরে, মেনুতে থাকলে সূরা তালিকা খোলে
      if (window.__quranTabs && window.__quranTabs.isReader()) window.__quranTabs.goBack();
      else openDrawer("surahDrawer");
    });
    document.getElementById("headerTitleBtn").addEventListener("click", () => openDrawer("surahDrawer"));
    document.getElementById("closeSurahBtn").addEventListener("click", closeDrawers);

    document.getElementById("openSettingsBtn").addEventListener("click", () => openDrawer("settingsDrawer"));
    document.getElementById("closeSettingsBtn").addEventListener("click", closeDrawers);
    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawers);

    document.getElementById("surahSearchInput").addEventListener("input", (e) => {
      renderSurahList(e.target.value);
    });

    document.getElementById("quickSurahSelect").addEventListener("change", (e) => {
      goToAyah(Number(e.target.value), 1, "left", false);
    });

    document.getElementById("quickAyahSelect").addEventListener("change", (e) => {
      goToAyah(state.surah, Number(e.target.value), "left", false);
    });

    document.getElementById("prevAyahBtn").addEventListener("click", stepPrev);
    document.getElementById("nextAyahBtn").addEventListener("click", stepNext);
    document.getElementById("bookmarkBtn").addEventListener("click", toggleBookmark);

    function toggleFocusReadingMode(forceVal = null) {
      state.settings.focusReadingMode = (typeof forceVal === "boolean")
        ? forceVal
        : !state.settings.focusReadingMode;
      saveSettings();
      applySettingsUI();
      showToast(state.settings.focusReadingMode
        ? "উপর ও নিচের অংশ লুকানো হয়েছে • পড়ুন"
        : "উপর ও নিচের অংশ দেখানো হচ্ছে");
    }

    document.getElementById("focusModeBtn").addEventListener("click", () => toggleFocusReadingMode());
    document.getElementById("focusRestoreBtn").addEventListener("click", () => toggleFocusReadingMode(false));


    // Settings Controls
    ["Arabic", "Pronunciation", "Translation", "Tafsir", "Hadith"].forEach(name => {
      document.getElementById("toggle" + name).addEventListener("change", (e) => {
        state.settings["show" + name] = e.target.checked;
        saveSettings();
        applySettingsUI();
      });
    });

    document.getElementById("arabicFontSelect").addEventListener("change", (e) => {
      state.settings.arabicFont = e.target.value;
      saveSettings();
      applySettingsUI();
    });

    document.getElementById("arabicSizeSlider").addEventListener("input", (e) => {
      state.settings.arabicSize = Number(e.target.value);
      saveSettings();
      applySettingsUI();
    });

    document.getElementById("banglaSizeSlider").addEventListener("input", (e) => {
      state.settings.banglaSize = Number(e.target.value);
      saveSettings();
      applySettingsUI();
    });

    document.getElementById("tafsirSizeSlider").addEventListener("input", (e) => {
      state.settings.tafsirSize = Number(e.target.value);
      saveSettings();
      applySettingsUI();
    });

    document.getElementById("themeDarkBtn").addEventListener("click", () => {
      state.settings.theme = "dark";
      saveSettings();
      applySettingsUI();
    });

    document.getElementById("themeSepiaBtn").addEventListener("click", () => {
      state.settings.theme = "sepia";
      saveSettings();
      applySettingsUI();
    });


    // Auto-hide Header & Bottom Bar whenever user scrolls (both up and down)
    (function setupScrollAutoHide() {
      let lastScrollY = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      let touchStartY = 0;
      let programmaticScrollUntil = 0;

      // Mark programmatic scrollTo calls so switching Ayah doesn't immediately hide bars
      const origScrollTo = window.scrollTo.bind(window);
      window.scrollTo = function(...args) {
        programmaticScrollUntil = Date.now() + 550;
        return origScrollTo(...args);
      };

      function hideChrome() {
        if (Date.now() < programmaticScrollUntil) return;
        if (state.isFullscreenArabic || state.settings.focusReadingMode) return;
        document.body.classList.add("scroll-hide-chrome");
      }

      function showChrome() {
        document.body.classList.remove("scroll-hide-chrome");
      }

      function onAnyScroll() {
        if (document.querySelector(".tab-pane.open")) return;
        if (state.isFullscreenArabic || state.settings.focusReadingMode) {
          showChrome();
          return;
        }
        const currentY = Math.max(
          0,
          window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0
        );
        const delta = Math.abs(currentY - lastScrollY);

        if (currentY <= 4) {
          showChrome();
        } else if (delta >= 4) {
          hideChrome();
        }
        lastScrollY = currentY;
      }

      // Listen on window, document, and body (capture phase catches inner scroll containers too)
      window.addEventListener("scroll", onAnyScroll, { passive: true, capture: true });
      document.addEventListener("scroll", onAnyScroll, { passive: true, capture: true });

      // Mobile touch vertical drag detection (works even on short verses or WebView wrappers)
      const viewport = document.getElementById("readerViewport");
      if (viewport) {
        viewport.addEventListener("touchstart", function(e) {
          if (e.touches && e.touches.length === 1) {
            touchStartY = e.touches[0].clientY;
          }
        }, { passive: true });

        viewport.addEventListener("touchmove", function(e) {
          if (e.touches && e.touches.length === 1) {
            const dy = Math.abs(e.touches[0].clientY - touchStartY);
            if (dy > 14) {
              hideChrome();
            }
          }
        }, { passive: true });
      }

      // Desktop mouse wheel / trackpad detection
      window.addEventListener("wheel", function(e) {
        if (Math.abs(e.deltaY) > 4) {
          hideChrome();
        }
      }, { passive: true });

      const pill = document.getElementById("scrollChromePill");
      if (pill) {
        pill.addEventListener("click", function(e) {
          e.stopPropagation();
          showChrome();
        });
      }
    })();

    window.addEventListener("online", updateNetworkBadge);
    window.addEventListener("offline", updateNetworkBadge);

    // Initialize Application
    (async function init() {
      updateNetworkBadge();
      applySettingsUI();
      await refreshOfflineStatsUI();
      populateSurahSelectors();

      const savedPos = JSON.parse(localStorage.getItem("quran_last_pos") || "null");
      if (savedPos && savedPos.surah && savedPos.ayah) {
        state.surah = savedPos.surah;
        state.ayah = savedPos.ayah;
      } else {
        state.surah = 83;
        state.ayah = 32;
      }

      /* ===== নিচের ট্যাব বার (একই স্কোপে, তাই script.js এর সব ফাংশন পায়) ===== */
/* ==========================================================================
   নিচের ট্যাব বার: হোম (পড়া) • অডিও বুক • রিডিং মোড • পছন্দ • ডাউনলোড
   (script.js এর পরে লোড হয়; script.js এর state, SURAHS, goToAyah ইত্যাদি ব্যবহার করে)
   ========================================================================== */
(function () {
  "use strict";
  if (typeof SURAHS === "undefined" || typeof state === "undefined") return;

  /* ---------- সংরক্ষণ (localStorage) ---------- */
  const FAV_KEY = "quran_fav_surahs_v1";
  const AUDIO_DONE_KEY = "quran_audio_done_v1";
  const LINKS_KEY = "quran_custom_links_v1";
  const BOOK_CACHE = "quran-books-offline-v1";

  function loadJSON(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  let favs = new Set(loadJSON(FAV_KEY, []));
  let audioDone = new Set(loadJSON(AUDIO_DONE_KEY, []));
  let customLinks = loadJSON(LINKS_KEY, []);
  let readFontSize = 34;

  const $ = (id) => document.getElementById(id);
  const bn = (n) => toBnNum(n);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- হাদীস ও তাফসীরের লিংক ---------- */
  const HADITH_LINKS = [
    ["সহীহ বুখারী (sunnah.com)", "https://sunnah.com/bukhari"],
    ["সহীহ মুসলিম (sunnah.com)", "https://sunnah.com/muslim"],
    ["সুনান আবু দাউদ (sunnah.com)", "https://sunnah.com/abudawud"],
    ["জামে আত-তিরমিযী (sunnah.com)", "https://sunnah.com/tirmidhi"],
    ["সুনান আন-নাসাঈ (sunnah.com)", "https://sunnah.com/nasai"],
    ["সুনান ইবনে মাজাহ (sunnah.com)", "https://sunnah.com/ibnmajah"],
    ["রিয়াদুস সালেহীন (sunnah.com)", "https://sunnah.com/riyadussalihin"],
    ["বাংলা হাদীস (হাদীস বিডি)", "https://www.hadithbd.com/"],
    ["বাংলা হাদীস গ্রন্থ — বুখারী, মুসলিম, তিরমিযী (ই-বাংলা লাইব্রেরি)", "https://www.ebanglalibrary.com/series/%e0%a6%ac%e0%a6%be%e0%a6%82%e0%a6%b2%e0%a6%be-%e0%a6%b9%e0%a6%be%e0%a6%a6%e0%a6%bf%e0%a6%b8/"]
  ];
  const TAFSIR_LINKS = [
    ["বাংলা অনুবাদ — আল-মুখতাসার (QuranEnc)", "https://quranenc.com/en/browse/bengali_mokhtasar/1"],
    ["তাফসীর সমূহের তালিকা (quran.com)", "https://quran.com/tafsirs"],
    ["তাফসীর আহসানুল বায়ান — বাংলা (quran.com)", "https://quran.com/bn/ash-shuraa/48/tafsirs/bn-tafsir-ahsanul-bayaan"]
  ];

  /* ---------- স্টাইল ---------- */
  const css = document.createElement("style");
  css.textContent = `
    .app-tabs{position:fixed;left:0;right:0;bottom:0;margin:0 auto;max-width:720px;width:100%;height:58px;z-index:48;display:flex;
      background:var(--bg-secondary);border-top:1px solid var(--border-subtle);box-shadow:0 -4px 18px rgba(0,0,0,.45)}
    .app-tab{flex:1;border:0;background:transparent;color:var(--text-muted);display:flex;flex-direction:column;align-items:center;justify-content:center;
      gap:2px;font-family:'Hind Siliguri',sans-serif;font-size:11px;font-weight:600;cursor:pointer;padding:4px 0}
    .app-tab svg{width:23px;height:23px}
    .app-tab.active{color:var(--accent-gold)}
    .app-tab.active svg{filter:drop-shadow(0 0 6px rgba(234,179,8,.45))}
    .bottom-dock{bottom:64px !important}
    .reader-viewport{padding-bottom:208px !important}
    body.focus-reading-mode .app-tabs{display:none !important}
    .app-tabs{transition:transform .22s ease,opacity .22s ease}
    body.scroll-hide-chrome:not(.focus-reading-mode) .app-tabs{transform:translateY(110%);opacity:0;pointer-events:none}
    .scroll-chrome-pill{z-index:60 !important}
    .tab-pane{position:fixed;top:0;bottom:0;left:0;right:0;margin:0 auto;max-width:720px;width:100%;z-index:42;display:none;flex-direction:column;
      background:var(--bg-primary);color:var(--text-primary);font-family:'Hind Siliguri',sans-serif}
    .tab-pane.open{display:flex}
    .pane-head{position:absolute;top:0;left:0;right:0;z-index:3;padding:12px 14px 8px;border-bottom:1px solid var(--border-subtle);background:var(--bg-secondary);transition:transform .22s ease,opacity .22s ease}
    body.scroll-hide-chrome .tab-pane .pane-head{transform:translateY(-105%);opacity:0;pointer-events:none}
    .rd-now{position:sticky;top:6px;z-index:2;display:flex;justify-content:center;pointer-events:none;margin:0 0 6px}
    #pane-read .pane-body{padding-top:46px}
    body.rd-editing #pane-read .pane-body{padding-top:calc(var(--ph,130px) + 8px)}
    .rd-now button{pointer-events:auto;font-family:inherit;cursor:pointer}
    .rd-now button{background:rgba(16,20,18,.92);border:1px solid var(--accent-gold);color:var(--accent-gold);border-radius:999px;padding:4px 14px;font-size:13px;font-weight:700;box-shadow:0 3px 12px rgba(0,0,0,.45)}
    .rd-ayah.playing .rd-ar{color:var(--accent-gold);background:rgba(234,179,8,.09);border:2px solid var(--accent-gold);border-radius:16px;padding:10px 8px}
    .pane-title{font-size:18px;font-weight:700;display:flex;align-items:center;gap:8px;color:var(--accent-gold)}
    .pane-sub{font-size:12.5px;color:var(--text-muted);margin-top:2px}
    body.rd-mushafview:not(.rd-showset) .rd-set,body.rd-mushafview:not(.rd-showset) .rd-help,body.rd-mushafview:not(.rd-showset) .rd-done,body.rd-mushafview:not(.rd-showset) .rd-pager{display:none}
    body.rd-mushafview .rd-edit .rd-page{cursor:zoom-in}
    .fsm{position:fixed;inset:0;z-index:2147482000;background:var(--bg-primary,#000);display:flex;flex-direction:column}
    .fsm-bar{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--border-subtle);font-size:12.5px;color:var(--text-muted)}
    .fsm-info{flex:1}
    .fsm-x{font-family:inherit;padding:6px 12px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);font-size:15px}
    .fsm-body{flex:1;overflow-y:auto;padding:14px 12px 40px}
    .dl-sec{margin:0 0 18px}
    .dl-sec-h{font-size:15px;font-weight:700;color:var(--accent-gold);margin:2px 4px 8px;padding-bottom:5px;border-bottom:1px solid var(--border-subtle)}
    .ab-headrow{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .ab-headrow .pane-search{width:min(52%,210px);margin-top:0;padding:7px 12px;flex:0 0 auto}
    .pane-search{width:100%;margin-top:8px;padding:9px 12px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);font-family:inherit;font-size:14.5px;outline:none}
    .pane-body{position:absolute;inset:0;overflow-y:auto;padding:calc(var(--ph,130px) + 8px) 10px 190px;-webkit-overflow-scrolling:touch}
    .ab-row{display:flex;align-items:center;gap:8px;padding:10px 8px;border-radius:12px;border:1px solid transparent;margin-bottom:6px;background:var(--bg-card)}
    .ab-row.now{border-color:var(--accent-green);background:var(--accent-green-dim)}
    .ab-num{width:34px;height:34px;border-radius:9px;background:var(--bg-band);color:var(--accent-green);font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:14px}
    .ab-info{flex:1;min-width:0;cursor:pointer}
    .ab-name{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ab-meta{font-size:12px;color:var(--text-muted);display:flex;gap:6px;align-items:center;flex-wrap:wrap}
    .ab-ar{font-family:var(--arabic-font);font-size:21px;color:var(--accent-gold);flex-shrink:0}
    .ab-btn{width:36px;height:36px;border-radius:50%;border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--text-primary);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;font-size:15px}
    .ab-btn.play{background:var(--accent-green);color:#05140b;border-color:var(--accent-green)}
    .ab-btn.fav.on{color:#ef4444;border-color:#ef4444}
    .ab-btn.dl.done{color:var(--accent-green);border-color:var(--accent-green)}
    .ab-btn:disabled{opacity:.5}
    .rd-bar{display:flex;gap:6px;align-items:center;margin-top:8px}
    .rd-bar select{flex:1;min-width:0;padding:8px;border-radius:9px;border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);font-family:inherit;font-weight:700;font-size:13.5px}
    .rd-bar button{padding:7px 10px;border-radius:9px;border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);font-family:inherit;font-weight:700;cursor:pointer}
    .rd-bismillah{text-align:center;font-family:var(--arabic-font);font-size:30px;color:var(--accent-gold);padding:14px 0 4px}
    .rd-ayah{padding:16px 6px;border-bottom:1px solid var(--border-subtle)}
    .rd-ar{direction:rtl;text-align:center;font-family:var(--arabic-font);line-height:2.1;color:var(--text-primary);word-spacing:5px}
    .rd-bn{margin-top:10px;font-size:var(--bangla-size);line-height:1.75;color:var(--text-secondary);text-align:center}
    .rd-tag{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:6px}
    .rd-bar button.on{background:var(--accent-gold);border-color:var(--accent-gold);color:#14120a}
    body.rd-editing .bottom-dock{display:none !important}
    body.rd-editing #pane-read .pane-body{padding-bottom:100px}
    .rd-set{border:1px solid var(--border-subtle);background:var(--bg-card);border-radius:14px;padding:8px 10px;margin-bottom:10px}
    .rd-linesrow{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14.5px;padding:2px 4px 4px}
    .rd-linesrow.off{opacity:.45}
    .rd-count{display:flex;align-items:center;gap:6px;flex-shrink:0}
    .rd-count button{width:38px;height:38px;font-size:20px}
    .rd-count input{width:54px;height:38px;box-sizing:border-box;text-align:center;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--text-primary);font-family:inherit;font-size:16px;font-weight:700}
    .rd-count button,.rd-pager button,.rd-jump,.rd-done{border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);border-radius:10px;font-family:inherit;font-weight:700;cursor:pointer}
    .rd-pager{display:flex;gap:8px;margin:10px 0 8px}
    .rd-pager button{flex:1;padding:11px 8px;font-size:14px}
    .rd-jump{display:block;width:100%;padding:9px 12px;font-size:14px}
    .rd-edit button:disabled{opacity:.4;cursor:default}
    .rd-info{font-size:12.5px;color:var(--text-muted);text-align:center;margin:8px 4px}
    .rd-page{border:2px solid var(--accent-gold);border-radius:16px;padding:8px 6px;background:rgba(234,179,8,.06)}
    .rd-flow.mushaf{text-align:justify;text-align-last:center}
    .rd-w{white-space:nowrap}
    .rd-sname{display:block;text-align:center;font-family:var(--arabic-font);font-size:24px;line-height:2;color:var(--accent-gold);border-top:1px solid var(--accent-gold);border-bottom:1px solid var(--accent-gold);margin:6px 0 2px}
    .rd-shead{display:block;text-align:center;text-align-last:center;line-height:1.8}
    .rd-tsurah{margin-top:14px;text-align:center;font-weight:700;color:var(--accent-gold)}
    .rd-trans .rd-bn{margin-top:12px}
    .rd-check{display:flex;align-items:center;gap:10px;padding:8px 4px;font-size:14.5px;cursor:pointer}
    .rd-check input{width:20px;height:20px;flex-shrink:0;accent-color:var(--accent-green)}
    .rd-done{display:block;width:100%;padding:11px;font-size:14.5px;background:var(--accent-green);border-color:var(--accent-green);color:#05140b}
    .rd-help{font-size:12px;color:var(--text-muted);text-align:center;margin:10px 6px;line-height:1.6}
    .rd-tag button{border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--accent-green);border-radius:999px;padding:3px 10px;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer}
    .dl-card{background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;padding:14px;margin-bottom:12px}
    .dl-title{font-size:15.5px;font-weight:700;color:var(--accent-green);margin-bottom:6px}
    .dl-desc{font-size:13px;color:var(--text-secondary);line-height:1.6}
    .dl-btn{width:100%;margin-top:10px;padding:11px 12px;border-radius:11px;border:1px solid var(--accent-green);background:var(--accent-green-dim);color:var(--accent-green);font-family:inherit;font-size:14.5px;font-weight:700;cursor:pointer}
    .dl-btn.gold{border-color:var(--accent-gold);background:rgba(234,179,8,.12);color:var(--accent-gold)}
    .dl-btn:disabled{opacity:.55}
    .dl-prog{height:8px;border-radius:999px;background:var(--bg-band);overflow:hidden;margin-top:10px;display:none}
    .dl-prog>div{height:100%;width:0;background:var(--accent-green);transition:width .2s}
    .dl-status{margin-top:6px;font-size:12.5px;color:var(--text-muted);line-height:1.5}
    .link-row{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-subtle);font-size:14.5px}
    .link-row:last-child{border-bottom:0}
    .link-row a{flex:1;color:var(--text-primary);text-decoration:none;font-weight:600}
    .link-row .go{color:var(--accent-gold);font-size:12.5px;font-weight:700;white-space:nowrap}
    .link-in{width:100%;margin-top:6px;padding:9px 11px;border-radius:9px;border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--text-primary);font-family:inherit;font-size:14px}

    .learn-banner{display:flex;align-items:center;gap:8px;width:calc(100% - 20px);margin:0 10px 8px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--accent-gold);
      background:linear-gradient(90deg,rgba(234,179,8,.14),rgba(34,197,94,.10));color:var(--text-primary);font-family:'Hind Siliguri',sans-serif;font-size:14px;font-weight:700;text-align:left;cursor:pointer;transition:transform .22s ease,opacity .22s ease}
    .learn-banner small{display:block;font-weight:500;font-size:12px;color:var(--text-secondary)}
    .learn-banner .arr{margin-left:auto;color:var(--accent-gold);font-size:20px}
    body.focus-reading-mode .learn-banner{display:none !important}
    body.learn-open .bottom-dock{display:none !important}
    body.scroll-hide-chrome:not(.focus-reading-mode) .learn-banner{transform:translateY(-140%);opacity:0;pointer-events:none}
    .ln-back{border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);border-radius:9px;padding:5px 10px;font-family:inherit;font-weight:700;cursor:pointer;font-size:13px}
    .ln-sec{background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;padding:14px;margin-bottom:12px}
    .ln-h{font-size:16.5px;font-weight:700;color:var(--accent-green);margin-bottom:6px}
    .ln-p{font-size:14.5px;line-height:1.8;color:var(--text-secondary)}
    .ln-p b{color:var(--text-primary)}
    .ln-note{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(234,179,8,.10);border-left:3px solid var(--accent-gold);font-size:13px;line-height:1.6;color:var(--text-secondary)}
    .ln-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px;direction:rtl}
    .ln-card{direction:ltr;border:1px solid var(--border-subtle);background:var(--bg-secondary);border-radius:12px;padding:8px 4px;text-align:center;cursor:pointer;color:var(--text-primary);font-family:'Hind Siliguri',sans-serif}
    .ln-card:active{border-color:var(--accent-green);background:var(--accent-green-dim)}
    .ln-card.sel{border-color:var(--accent-gold);background:rgba(234,179,8,.12)}
    .ln-ar{font-family:var(--arabic-font);font-size:34px;line-height:1.5;color:var(--text-primary)}
    .ln-nm{font-size:12.5px;font-weight:700;color:var(--accent-gold)}
    .ln-sd{font-size:11px;color:var(--text-muted);line-height:1.3}
    .ln-sylgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
    .ln-syl{border:1px solid var(--border-subtle);background:var(--bg-secondary);border-radius:12px;padding:8px 4px;text-align:center;cursor:pointer;color:var(--text-primary);font-family:'Hind Siliguri',sans-serif}
    .ln-syl:active{border-color:var(--accent-green);background:var(--accent-green-dim)}
    .ln-syl .ln-ar{font-size:38px}
    .ln-bn{font-size:15px;font-weight:700;color:var(--accent-green)}
    .ln-lbl{font-size:12px;color:var(--text-muted)}
    .ln-sel{width:100%;margin-top:8px;padding:9px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--text-primary);font-family:inherit;font-size:14.5px;font-weight:700}
    .ln-list{margin:8px 0 0 18px;font-size:14.5px;line-height:1.85;color:var(--text-secondary)}
    .ln-list b{color:var(--text-primary)}
    .ln-sym{font-family:var(--arabic-font);font-size:26px;color:var(--accent-gold);padding:0 6px}
    .empty-note{padding:30px 10px;text-align:center;color:var(--text-muted);font-size:14px;line-height:1.7}
  `;
  document.head.appendChild(css);

  /* ---------- আইকন ---------- */
  const ICON = {
    home: '<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z" fill="currentColor"/>',
    audio: '<path d="M4 5h4v14H4zM10 5h4v14h-4z" fill="currentColor"/><path d="M16 6l4 1.2-3.2 12L13 18z" fill="currentColor"/>',
    read: '<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6.5v13" stroke="currentColor" stroke-width="2"/>',
    heart: '<path d="M12 20.5s-8-4.8-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.8-8 10.6-8 10.6z" fill="currentColor"/>',
    dl: '<path d="M12 3v11m0 0l-4-4m4 4l4-4M5 19h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  /* ---------- ট্যাব বার ও প্যানেল তৈরি ---------- */
  const TABS = [
    ["home", "পড়া", "home"],
    ["audio", "অডিও বুক", "audio"],
    ["read", "রিডিং", "read"],
    ["dl", "ডাউনলোড", "dl"]
  ];
  const tabBar = document.createElement("nav");
  tabBar.className = "app-tabs";
  tabBar.setAttribute("aria-label", "প্রধান মেনু");
  tabBar.innerHTML = TABS.map(([id, label, ic]) =>
    `<button class="app-tab${id === "home" ? " active" : ""}" data-tab="${id}" aria-label="${label}">${svg(ic)}<span>${label}</span></button>`).join("");
  document.body.appendChild(tabBar);

  const panes = {};
  ["audio", "read", "dl", "learn", "salah", "wudu", "dua", "clock", "times", "qibla"].forEach((id) => {
    const p = document.createElement("section");
    p.className = "tab-pane";
    p.id = "pane-" + id;
    document.body.appendChild(p);
    panes[id] = p;
  });

  let currentTab = "home";
  let readerOpen = false; // পড়া ট্যাবে: false = মূল মেনু, true = সূরা পড়ার স্ক্রিন
  function pushView() {
    try { if (!(history.state && history.state.quranView)) history.pushState({ quranView: 1 }, ""); } catch (e) {}
  }
  function syncHomeMenu() {
    document.body.classList.toggle("home-menu", currentTab === "home" && !readerOpen);
  }
  function showReader() {
    readerOpen = true;
    switchTab("home");
    pushView();
  }
  // অ্যাপ নিজে অডিও থামালে প্লে বাটন ও অবস্থাও "থামানো" হতে হবে
  function stopRecitation() {
    if (!audioEl.paused) audioEl.pause();
    updatePlayButtonIcon(false);
  }
  function goMenu() {
    stopRecitation();
    readerOpen = false;
    if (state.settings.focusReadingMode) {
      state.settings.focusReadingMode = false;
      saveSettings();
      applySettingsUI();
    }
    switchTab("home");
  }
  function goBack() {
    if (history.state && history.state.quranView) history.back();
    else goMenu();
  }
  function chromeShowSafe() { document.body.classList.remove("scroll-hide-chrome"); }
  function switchTab(id) {
    currentTab = id;
    if (id !== "read" && rdEditing) setEditing(false);
    tabBar.querySelectorAll(".app-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === id));
    Object.keys(panes).forEach((k) => panes[k].classList.toggle("open", k === id));
    if (state.settings.focusReadingMode && id !== "home") toggleFocusReadingMode(false);
    chromeShowSafe();
    document.body.classList.remove("learn-open");
    if (id === "audio") renderAudioRows();
    if (id === "read") { renderReading(); paneIgnoreUntil = Date.now() + 700; if (!rdView.mushaf) document.body.classList.add("scroll-hide-chrome"); }
    if (id === "dl") renderDownloads();
    if (id === "home") window.scrollTo({ top: 0 });
    else pushView();
    syncHomeMenu();
    setTimeout(measureHeads, 30);
  }
  tabBar.addEventListener("click", (e) => {
    const b = e.target.closest(".app-tab");
    if (!b) return;
    if (b.dataset.tab !== "home") return switchTab(b.dataset.tab);
    // তিলাওয়াত চলতে থাকলে অন্য ট্যাব থেকে রিডারে ফিরবে, না হলে মূল মেনু
    if (currentTab !== "home" && state.isAudioPlaying) showReader();
    else goMenu();
  });

  /* ---------- সাধারণ: পছন্দ টগল ---------- */
  function toggleFav(n) {
    if (favs.has(n)) favs.delete(n); else favs.add(n);
    saveJSON(FAV_KEY, Array.from(favs));
    if (currentTab === "audio") refreshAudioRows();
    refreshFavSec();
    if (currentTab === "read") updateReadFavBtn();
  }

  function openInReader(s, a) {
    showReader();
    goToAyah(s, a || 1, "left", false);
  }

  /* ---------- অডিও সংরক্ষণ সহায়ক ---------- */
  async function cacheAyahAudio(cache, s, a) {
    const key = `https://offline-quran.local/alafasy/${pad3(s)}${pad3(a)}.mp3`;
    if (await cache.match(key)) return true;
    const urls = getAlafasyAudioUrls(s, a);
    for (const u of urls) {
      try {
        const r = await fetch(u);
        if (r.ok) { await cache.put(key, r); return true; }
      } catch (e) {}
    }
    return false;
  }

  /* একটি সূরার টেক্সট + অডিও সংরক্ষণ। onProgress(done,total) */
  async function saveSurahOffline(n, withAudio, onProgress, shouldStop) {
    await loadSurahData(n);
    if (!withAudio) return !missingSurahs.has(n);
    if (!("caches" in window)) return false;
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const total = SURAHS[n - 1].ayahs;
    let done = 0, failed = 0, next = 1;
    async function worker() {
      while (next <= total && !(shouldStop && shouldStop())) {
        const a = next++;
        const ok = await cacheAyahAudio(cache, n, a);
        if (!ok) failed++;
        done++;
        if (onProgress) onProgress(done, total);
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    if (!failed && !(shouldStop && shouldStop())) {
      if (missingSurahs.has(n)) return false;
      audioDone.add(n);
      saveJSON(AUDIO_DONE_KEY, Array.from(audioDone));
      return true;
    }
    return false;
  }

  /* ======================= ২. অডিও বুক ======================= */
  let audioQuery = "";
  function buildAudioPane() {
    panes.audio.innerHTML = `
      <div class="pane-head">
        <div class="ab-headrow"><div class="pane-title">🎧 অডিও বুক</div>
        <input class="pane-search" id="abSearch" placeholder="খুঁজুন..." aria-label="সূরার নাম বা নম্বর খুঁজুন" /></div>
      </div>
      <div class="pane-body" id="abList"></div>`;
    $("abSearch").addEventListener("input", (e) => { audioQuery = e.target.value; renderAudioRows(); });
    $("abList").addEventListener("click", onAudioClick);
  }

  function renderAudioRows() {
    const q = audioQuery.trim().toLowerCase();
    const list = SURAHS.filter((s) => !q || s.bn.toLowerCase().includes(q) || s.ar.includes(q) || String(s.n) === q || bn(s.n) === q);
    $("abList").innerHTML = list.map((s) => `
      <div class="ab-row" data-n="${s.n}">
        <div class="ab-num">${bn(s.n)}</div>
        <div class="ab-info" data-act="open">
          <div class="ab-name">${s.bn}</div>
          <div class="ab-meta"><span>${s.type} • ${bn(s.ayahs)} আয়াত</span><span class="ab-off"></span></div>
        </div>
        <div class="ab-ar">${s.ar}</div>
        <button class="ab-btn dl" data-act="dl" title="অডিও + টেক্সট অফলাইনে সেভ">⬇</button>
        <button class="ab-btn fav" data-act="fav" title="পছন্দ">♥</button>
        <button class="ab-btn play" data-act="play" title="সূরা শুনুন">▶</button>
      </div>`).join("") || '<div class="empty-note">কোনো সূরা পাওয়া যায়নি</div>';
    refreshAudioRows();
  }

  function refreshAudioRows() {
    const playing = !audioEl.paused && !audioEl.ended;
    $("abList").querySelectorAll(".ab-row").forEach((row) => {
      const n = Number(row.dataset.n);
      const isNow = n === state.surah && playing;
      row.classList.toggle("now", n === state.surah && (playing || audioEl.currentTime > 0));
      row.querySelector(".play").textContent = isNow ? "❚❚" : "▶";
      row.querySelector(".fav").classList.toggle("on", favs.has(n));
      const dl = row.querySelector(".dl");
      const done = audioDone.has(n);
      dl.classList.toggle("done", done);
      dl.textContent = done ? "✓" : "⬇";
      row.querySelector(".ab-off").textContent = done ? "✓ অফলাইন অডিও" : (state.savedSurahsSet.has(n) ? "✓ টেক্সট অফলাইন" : "");
    });
  }

  async function onAudioClick(e) {
    const t = e.target.closest("[data-act]");
    if (!t) return;
    const row = t.closest(".ab-row");
    const n = Number(row.dataset.n);
    const act = t.dataset.act;
    if (act === "fav") return toggleFav(n);
    if (act === "open") return openInReader(n, 1);
    if (act === "play") {
      if (n === state.surah && (audioEl.currentTime > 0 || state.isAudioPlaying)) {
        return toggleAudioPlayback();
      }
      state.settings.autoPlayNext = true;
      goToAyah(n, 1, null, true);
      showToast(`সূরা ${SURAHS[n - 1].bn} শুরু হচ্ছে`);
      return;
    }
    if (act === "dl") {
      if (audioDone.has(n)) return showToast("এই সূরা আগেই অফলাইনে সেভ আছে");
      if (!navigator.onLine) return showToast("ডাউনলোডের জন্য ইন্টারনেট দরকার");
      t.disabled = true;
      t.textContent = "0%";
      const ok = await saveSurahOffline(n, true, (d, tot) => { t.textContent = Math.round((d / tot) * 100) + "%"; });
      t.disabled = false;
      showToast(ok ? `✓ সূরা ${SURAHS[n - 1].bn} অফলাইনে সেভ হয়েছে` : "কিছু আয়াত ডাউনলোড হয়নি, আবার চেষ্টা করুন");
      if (typeof refreshOfflineStatsUI === "function") refreshOfflineStatsUI();
      refreshAudioRows();
    }
  }
  ["play", "pause", "ended", "loadstart"].forEach((ev) => audioEl.addEventListener(ev, () => { if (currentTab === "audio") refreshAudioRows(); }));

  /* ======================= ৩. রিডিং মোড ======================= */
  let readSurah = 1;
  let readToken = 0;
  function buildReadPane() {
    panes.read.innerHTML = `
      <div class="pane-head">
        <div class="pane-title">📖 রিডিং মোড</div>
        <div class="pane-sub">পুরো সূরা: আরবি ও বাংলা অনুবাদ একসাথে</div>
        <div class="rd-bar">
          <select id="rdSurah" aria-label="সূরা">${SURAHS.map((s) => `<option value="${s.n}">${bn(s.n)}. ${s.bn} (${bn(s.ayahs)})</option>`).join("")}</select>
          <button id="rdMinus" aria-label="লেখা ছোট">A-</button>
          <button id="rdPlus" aria-label="লেখা বড়">A+</button>
          <button id="rdEdit" aria-label="এডিট" title="এডিট" aria-pressed="false">✎</button>
          <button id="rdFav" aria-label="পছন্দ">♥</button>
        </div>
      </div>
      <div class="pane-body" id="rdBody"></div>`;
    $("rdSurah").addEventListener("change", (e) => {
      readSurah = Number(e.target.value);
      if (rdEditing) goPage({ s: readSurah, a: 1, w: 0 }); else renderReading(true);
    });
    $("rdEdit").addEventListener("click", () => {
      if (rdEditing && rdView.mushaf) { document.body.classList.toggle("rd-showset"); $("rdBody").scrollTop = 0; return; }
      rdEditing ? closeEditor() : openEditor();
    });
    bindEditor($("rdBody"));
    $("rdMinus").addEventListener("click", () => { readFontSize = Math.max(22, readFontSize - 4); applyReadFont(); });
    $("rdPlus").addEventListener("click", () => { readFontSize = Math.min(72, readFontSize + 4); applyReadFont(); });
    $("rdFav").addEventListener("click", () => toggleFav(readSurah));
    $("rdBody").addEventListener("click", (e) => {
      const b = e.target.closest("[data-play]");
      if (b) { state.settings.autoPlayNext = true; goToAyah(readSurah, Number(b.dataset.play), null, true); showToast("তিলাওয়াত চলছে (নিচের প্লেয়ার)"); }
    });
  }
  function applyReadFont() { document.querySelectorAll("#rdBody .rd-ar").forEach((el) => { el.style.fontSize = readFontSize + "px"; }); }
  function updateReadFavBtn() { const b = $("rdFav"); if (b) { b.style.color = favs.has(readSurah) ? "#ef4444" : ""; b.style.borderColor = favs.has(readSurah) ? "#ef4444" : ""; } }

  async function renderReading(force) {
    const my = ++readToken;
    setEditing(false);
    if (!force && readSurah === 1 && state.surah !== 1) readSurah = state.surah;
    else if (!force) readSurah = state.surah;
    $("rdSurah").value = readSurah;
    updateReadFavBtn();
    const body = $("rdBody");
    if (rdView.mushaf) {
      rdPos = { a: !force && readSurah === state.surah && state.ayah ? state.ayah : 1, w: 0 };
      if (!force && rdLast && !state.isAudioPlaying) { readSurah = rdLast.s; rdPos = { a: rdLast.a, w: 0 }; $("rdSurah").value = readSurah; updateReadFavBtn(); }
      rdNav = { prev: null, next: null };
      stopRecitation();
      document.body.classList.remove("rd-showset");
      setEditing(true);
      chromeShow();
      body.innerHTML = "";
      renderEdit(true);
      return;
    }
    body.innerHTML = '<div class="empty-note">লোড হচ্ছে...</div>';
    const verses = await loadSurahData(readSurah);
    if (my !== readToken) return;
    const meta = SURAHS[readSurah - 1];
    if (missingSurahs.has(readSurah) && !Object.values(verses).some((v) => v.arabic)) {
      body.innerHTML = '<div class="empty-note">এই সূরাটি এখনো ফোনে সেভ হয়নি।<br>ইন্টারনেট চালু করে আবার খুলুন, অথবা "ডাউনলোড" ট্যাব থেকে সব সূরা সেভ করুন।</div>';
      measureHeads();
      return;
    }
    let html = '<div class="rd-now"><button type="button" id="rdNowBtn" aria-label="সূরা ও আয়াত বেছে নিন"><span id="rdNowText"></span> ▾</button></div>';
    if (readSurah !== 1 && readSurah !== 9) html += '<div class="rd-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>';
    for (let a = 1; a <= meta.ayahs; a++) {
      const v = verses[a];
      if (!v || !v.arabic) continue;
      html += `<div class="rd-ayah" data-a="${a}">
        <div class="rd-tag"><span>${meta.bn} • আয়াত ${bn(a)}</span><button data-play="${a}">▶ শুনুন</button></div>
        <div class="rd-ar">${v.arabic} <span class="ayah-end-badge">${toArNum(a)}</span></div>
        <div class="rd-bn">${esc(v.translation)}</div></div>`;
    }
    body.innerHTML = html || '<div class="empty-note">এই সূরা লোড করা যায়নি। ইন্টারনেট চালু করে আবার চেষ্টা করুন।</div>';
    applyReadFont();
    paneIgnoreUntil = Date.now() + 500;
    body.scrollTop = 0;
    setNowChip(1);
    measureHeads();
    trackReading(true);
  }

  /* ---------- রিডিং মোডের এডিট: শুধু পাতার সাজ বদলানো যায় ----------
     প্রতি পাতায় কত লাইন, অথবা কোরআনের পুরো এক পৃষ্ঠা, আর বাংলা অনুবাদ দেখাবে কি না।
     আরবি আয়াত ও বাংলা অর্থ কখনো বদলানো যায় না। */
  // মদিনা মুসহাফের ৬০৪ পৃষ্ঠার প্রতিটি কত নম্বর আয়াত থেকে শুরু (সূত্র: Tanzil / quran-meta)
  const PAGE_STARTS = [
    1,8,13,24,32,37,45,56,65,69,77,84,91,96,101,109,113,120,127,134,142,149,153,161,171,177,
    184,189,194,198,204,210,218,223,227,232,238,241,245,253,256,260,264,267,272,277,282,289,290,294,303,309,
    316,323,331,339,346,355,364,371,377,385,394,402,409,415,426,434,442,447,451,459,467,474,480,488,494,500,
    505,508,513,517,520,527,531,538,545,553,559,568,573,580,585,588,595,599,607,615,621,628,634,641,648,656,
    664,669,672,675,679,683,687,693,701,706,711,715,720,727,734,740,746,752,759,765,773,778,783,790,798,808,
    817,825,834,842,849,858,863,871,880,884,891,900,908,914,921,927,932,936,941,947,955,966,977,985,992,998,
    1006,1012,1022,1028,1036,1042,1050,1059,1075,1085,1092,1098,1104,1110,1114,1118,1125,1133,1142,1150,1161,1169,1177,1186,1194,1201,
    1206,1213,1222,1230,1236,1242,1249,1256,1262,1267,1272,1276,1283,1290,1297,1304,1308,1315,1322,1329,1335,1342,1347,1353,1358,1365,
    1371,1379,1385,1390,1398,1407,1418,1426,1435,1443,1453,1462,1471,1479,1486,1493,1502,1511,1519,1527,1536,1545,1555,1562,1571,1582,
    1591,1601,1611,1619,1627,1634,1640,1649,1660,1666,1675,1683,1692,1700,1708,1713,1721,1726,1736,1742,1750,1756,1761,1769,1775,1784,
    1793,1803,1818,1834,1854,1873,1893,1908,1916,1928,1936,1944,1956,1966,1974,1981,1989,1995,2004,2012,2020,2030,2037,2047,2057,2068,
    2079,2088,2096,2105,2116,2126,2134,2145,2156,2161,2168,2175,2186,2194,2202,2215,2224,2238,2251,2262,2276,2289,2302,2315,2327,2346,
    2361,2386,2400,2413,2425,2436,2447,2462,2474,2484,2494,2508,2519,2528,2541,2556,2565,2574,2585,2596,2601,2611,2619,2626,2634,2642,
    2651,2660,2668,2674,2691,2701,2716,2733,2748,2763,2778,2792,2802,2812,2819,2823,2828,2835,2845,2850,2853,2858,2867,2876,2888,2899,
    2911,2923,2933,2952,2972,2993,3016,3044,3069,3092,3116,3139,3160,3173,3182,3195,3204,3215,3223,3236,3248,3258,3266,3274,3281,3288,
    3296,3303,3312,3323,3330,3337,3347,3355,3364,3371,3379,3386,3393,3404,3415,3425,3434,3442,3451,3460,3470,3481,3489,3498,3504,3515,
    3524,3534,3540,3549,3556,3564,3569,3577,3584,3588,3596,3607,3614,3621,3629,3638,3646,3655,3664,3672,3679,3691,3699,3705,3718,3733,
    3746,3760,3776,3789,3813,3840,3865,3891,3915,3942,3971,3987,3997,4013,4032,4054,4064,4069,4080,4090,4099,4106,4115,4126,4133,4141,
    4150,4159,4167,4174,4183,4192,4200,4211,4219,4230,4239,4248,4257,4265,4273,4283,4288,4295,4304,4317,4324,4336,4348,4359,4373,4386,
    4399,4415,4433,4454,4474,4487,4496,4506,4516,4525,4531,4539,4546,4557,4565,4575,4584,4593,4599,4607,4612,4617,4624,4631,4646,4666,
    4682,4706,4727,4750,4767,4785,4811,4829,4853,4874,4896,4918,4942,4969,4996,5030,5056,5079,5087,5094,5100,5105,5111,5116,5126,5130,
    5136,5143,5151,5156,5162,5169,5178,5186,5193,5200,5209,5218,5223,5230,5237,5242,5254,5268,5287,5314,5332,5358,5386,5415,5430,5448,
    5461,5476,5495,5513,5543,5571,5597,5617,5642,5673,5703,5728,5759,5801,5830,5855,5883,5910,5932,5964,5994,6017,6044,6073,6099,6126,
    6138,6156,6177,6194,6208,6222
  ];
  const SURAH_OFFSET = SURAHS.reduce((list, m) => { list.push(list[list.length - 1] + m.ayahs); return list; }, [0]);
  const ayahId = (s, a) => SURAH_OFFSET[s - 1] + a;
  function ayahRef(id) {
    let s = 1;
    while (SURAH_OFFSET[s] < id) s++;
    return { s, a: id - SURAH_OFFSET[s - 1] };
  }
  function mushafPageOf(s, a) {
    const id = ayahId(s, a);
    let lo = 0, hi = PAGE_STARTS.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (PAGE_STARTS[mid] <= id) lo = mid; else hi = mid - 1; }
    return lo + 1;
  }

  const RD_VIEW_KEY = "quran_rd_view_v1";
  const BISMILLAH = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  const rdView = Object.assign({ lines: 4, mushaf: false, bn: true }, loadJSON(RD_VIEW_KEY, {}));
  const clampLines = (n) => Math.min(60, Math.max(1, Math.round(Number(n)) || 4));
  rdView.lines = clampLines(rdView.lines);
  let rdEditing = false;
  let rdLast = null;               // সর্বশেষ দেখা মুসহাফ পাতা (ট্যাবে ফিরলে ওখান থেকেই)
  let rdPos = { a: 1, w: 0 };      // পাতার যে শব্দটি ধরে রাখা হয় (সূরা = readSurah)
  let rdNav = { prev: null, next: null };
  const rdLineCache = new Map();

  function saveView() { saveJSON(RD_VIEW_KEY, rdView); }
  /* "১ পাতা = কোরআনের ১ পৃষ্ঠা" চালু থাকলে রিডিং ট্যাব সরাসরি কোরআনের পৃষ্ঠা দেখায়; সাজ-সেটিংস ✎ চাপলে খোলে */
  function syncMushafClass() { document.body.classList.toggle("rd-mushafview", rdEditing && rdView.mushaf); }
  let fsmEl = null;
  function closeMushafFs() { if (fsmEl) { fsmEl.remove(); fsmEl = null; } }
  function refreshMushafFs() {
    if (!fsmEl) return;
    const src = $("rdBody").querySelector(".rd-page");
    if (!src) return;
    fsmEl.querySelector(".fsm-info").textContent = $("rdBody").querySelector(".rd-info").textContent;
    const c = fsmEl.querySelector(".fsm-body");
    const tr = $("rdBody").querySelector(".rd-trans");
    c.innerHTML = '<div class="rd-page fsm-page">' + src.innerHTML + "</div>" + (rdView.bn && tr && !tr.hidden ? '<div class="rd-trans">' + tr.innerHTML + "</div>" : "");
    c.querySelectorAll(".rd-flow").forEach((f) => { f.style.fontSize = Math.min(80, readFontSize + 8) + "px"; });
    c.scrollTop = 0;
  }
  function openMushafFs() {
    if (fsmEl || !rdEditing || !rdView.mushaf) return;
    fsmEl = document.createElement("div");
    fsmEl.className = "fsm";
    fsmEl.innerHTML = '<div class="fsm-bar"><span class="fsm-info"></span><button type="button" class="fsm-x" aria-label="বন্ধ করুন">✕</button></div><div class="fsm-body"></div>';
    document.body.appendChild(fsmEl);
    try { history.pushState({ fsm: 1 }, ""); } catch (e) {}
    let sx = 0, sy = 0;
    fsmEl.addEventListener("click", (e) => { if (e.target.closest(".fsm-x")) closeMushafFs(); });
    fsmEl.addEventListener("touchstart", (e) => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    fsmEl.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) stepPage(dx < 0 ? 1 : -1);
    }, { passive: true });
    refreshMushafFs();
  }
  function setEditing(on) {
    rdEditing = on;
    document.body.classList.toggle("rd-editing", on);
    syncMushafClass();
    if (!on) closeMushafFs();
    const b = $("rdEdit");
    if (b) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }
  }
  // যে আয়াতটি বাজছে বা পর্দায় দেখা যাচ্ছে
  function currentReadAyah() {
    const body = $("rdBody");
    const playing = body.querySelector(".rd-ayah.playing");
    if (playing) return Number(playing.dataset.a);
    const top = body.getBoundingClientRect().top + (document.body.classList.contains("scroll-hide-chrome") ? 40 : parseInt(getComputedStyle(panes.read).getPropertyValue("--ph")) || 130);
    for (const r of body.querySelectorAll(".rd-ayah")) if (r.getBoundingClientRect().bottom > top + 10) return Number(r.dataset.a);
    return 1;
  }
  function openEditor() {
    rdPos = { a: currentReadAyah(), w: 0 };
    rdNav = { prev: null, next: null };
    stopRecitation();
    setEditing(true);
    chromeShow();
    pushView();
    $("rdBody").innerHTML = "";
    renderEdit(true);
  }
  async function closeEditor() {
    const a = rdPos.a;
    await renderReading(true);
    const row = $("rdBody").querySelector(`.rd-ayah[data-a="${a}"]`);
    if (!row || rdEditing) return;
    paneIgnoreUntil = Date.now() + 1100;
    row.scrollIntoView({ block: "center" });
    setNowChip(a);
  }
  function goPage(target) {
    if (!target) return;
    readSurah = target.s;
    rdPos = { a: target.a, w: target.w || 0 };
    rdNav = { prev: null, next: null };
    renderEdit(true);
  }
  const stepPage = (d) => goPage(d < 0 ? rdNav.prev : rdNav.next);

  // আয়াতকে শব্দে ভাগ করা; থামার চিহ্ন আগের শব্দের সাথে থাকে
  function ayahWords(s, a, arabic) {
    const words = [];
    let lead = "";
    String(arabic).replace(/﻿/g, "").trim().split(/\s+/).forEach((t) => {
      if (/[ء-يٮ-ۓ]/.test(t)) { words.push(lead + t); lead = ""; }
      else if (words.length) words[words.length - 1] += " " + t;
      else lead += t + " ";
    });
    // ডেটায় প্রথম আয়াতের সাথে বিসমিল্লাহ জোড়া থাকলে আলাদা শিরোনামে দেখানো হয়
    if (a === 1 && s !== 1 && s !== 9 && words.length > 4) {
      const plain = words.slice(0, 4).join(" ").replace(/[ً-ٰٟۖ-ۭـ࣓-ࣿ]/g, "").replace(/ٱ/g, "ا").replace(/[ىی]/g, "ي");
      if (plain === "بسم الله الرحمن الرحيم") words.splice(0, 4);
    }
    return words.map((text, w) => ({ s, a, w, text, end: w === words.length - 1 }));
  }
  const wordHTML = (x) => `<span class="rd-w" data-s="${x.s}" data-a="${x.a}" data-w="${x.w}">${esc(x.text)}${x.end ? ` <span class="ayah-end-badge">${toArNum(x.a)}</span>` : ""}</span>`;
  const surahHeadHTML = (s) => `<div class="rd-shead"><div class="rd-sname">سُورَةُ ${SURAHS[s - 1].ar}</div>${s !== 1 && s !== 9 ? `<div class="rd-bismillah">${BISMILLAH}</div>` : ""}</div>`;

  // আরবি ফন্ট আসার পর লাইন মাপতে হয়
  async function arabicFontReady(el) {
    if (!document.fonts || !document.fonts.load) return;
    const wait = new Promise((resolve) => setTimeout(resolve, 1500));
    try { await Promise.race([document.fonts.load(`${readFontSize}px ${getComputedStyle(el).fontFamily}`, "بسم الله"), wait]); } catch (e) {}
  }
  // পুরো সূরা সাজিয়ে দেখা হয় কোন লাইন কোন শব্দে শুরু
  function lineStarts(flow, s, words) {
    const key = [s, flow.clientWidth, readFontSize, words.length].join("|");
    if (rdLineCache.has(key)) return rdLineCache.get(key);
    flow.innerHTML = words.map(wordHTML).join(" ");
    const half = parseFloat(getComputedStyle(flow).lineHeight) / 2 || readFontSize;
    const starts = [];
    let top = -Infinity;
    flow.querySelectorAll(".rd-w").forEach((el, i) => {
      const t = el.offsetTop;
      if (t > top + half) { starts.push(i); top = t; }
    });
    if (flow.clientWidth) rdLineCache.set(key, starts);
    return starts;
  }

  function editorSkeleton(body) {
    const pager = '<button type="button" class="rd-step" data-step="-1">← আগের পাতা</button><button type="button" class="rd-step" data-step="1">পরের পাতা →</button>';
    body.innerHTML = `<div class="rd-edit">
      <div class="rd-set">
        <div class="rd-linesrow"><span>প্রতি পাতায় আরবি লাইন</span>
          <span class="rd-count"><button type="button" data-lines="-1" aria-label="লাইন কমান">−</button><input type="number" class="rd-lines" min="1" max="60" inputmode="numeric" aria-label="প্রতি পাতায় লাইন সংখ্যা"><button type="button" data-lines="1" aria-label="লাইন বাড়ান">+</button></span></div>
        <label class="rd-check"><input type="checkbox" class="rd-mushaf"> ১ পাতা = কোরআনের ১ পৃষ্ঠা (আরবি)</label>
        <label class="rd-check"><input type="checkbox" class="rd-showbn"> আরবির সাথে বাংলা অনুবাদ দেখান</label>
      </div>
      <div class="rd-pager">${pager}</div>
      <select class="rd-jump" aria-label="যে পাতায় যেতে চান"></select>
      <div class="rd-info" aria-live="polite"></div>
      <div class="rd-page"><div class="rd-head"></div><div class="rd-ar rd-flow" dir="rtl" lang="ar"></div><div class="rd-msg"></div></div>
      <div class="rd-trans"></div>
      <div class="rd-pager">${pager}</div>
      <button type="button" class="rd-done">✓ সম্পন্ন</button>
      <div class="rd-help">আয়াত ও অর্থ বদলানো যায় না। এখানে শুধু পাতার সাজ ঠিক করা যায়।</div>
    </div>`;
  }

  async function renderEdit(toTop) {
    const my = ++readToken;
    const body = $("rdBody");
    if (!body.querySelector(".rd-edit")) editorSkeleton(body);
    const el = (c) => body.querySelector(c);
    const s = readSurah, meta = SURAHS[s - 1];
    rdPos.a = Math.min(Math.max(1, rdPos.a), meta.ayahs);
    $("rdSurah").value = s;
    updateReadFavBtn();
    el(".rd-lines").value = rdView.lines;
    el(".rd-mushaf").checked = rdView.mushaf;
    el(".rd-showbn").checked = rdView.bn;
    el(".rd-linesrow").classList.toggle("off", rdView.mushaf);
    el(".rd-linesrow").querySelectorAll("input, button").forEach((x) => { x.disabled = rdView.mushaf; });
    const flow = el(".rd-flow");
    applyReadFont();

    const mushaf = rdView.mushaf;
    const page = mushaf ? mushafPageOf(s, rdPos.a) : 0;
    const refs = [];
    if (mushaf) {
      const last = page < 604 ? PAGE_STARTS[page] - 1 : SURAH_OFFSET[114];
      for (let id = PAGE_STARTS[page - 1]; id <= last; id++) refs.push(ayahRef(id));
    }
    const need = mushaf ? Array.from(new Set(refs.map((r) => r.s))) : [s];
    const wait = setTimeout(() => { if (my === readToken) { el(".rd-msg").textContent = "লোড হচ্ছে..."; flow.innerHTML = ""; el(".rd-head").innerHTML = ""; el(".rd-trans").innerHTML = ""; } }, 250);
    const data = {};
    for (const n of need) data[n] = await loadSurahData(n);
    await arabicFontReady(flow);
    clearTimeout(wait);
    if (my !== readToken || !rdEditing) return;

    const has = (r) => Boolean(data[r.s][r.a] && data[r.s][r.a].arabic);
    const missing = mushaf ? !refs.every(has) : !Array.from({ length: meta.ayahs }, (_, i) => ({ s, a: i + 1 })).every(has);
    let shown = [], info = "", head = "";
    el(".rd-msg").innerHTML = "";
    flow.classList.toggle("mushaf", mushaf);
    flow.style.visibility = "";

    if (mushaf) {
      const at = (p) => (p >= 1 && p <= 604 ? ayahRef(PAGE_STARTS[p - 1]) : null);
      rdNav = { prev: at(page - 1), next: at(page + 1) };
      const names = need.map((n) => {
        const list = refs.filter((r) => r.s === n);
        return `সূরা ${SURAHS[n - 1].bn} (আয়াত ${bn(list[0].a)}${list.length > 1 ? "–" + bn(list[list.length - 1].a) : ""})`;
      });
      info = `কোরআনের পৃষ্ঠা ${bn(page)} / ${bn(604)} • ${names.join(", ")}`;
      if (!missing) {
        shown = refs;
        flow.innerHTML = refs.map((r) => (r.a === 1 ? surahHeadHTML(r.s) : "") + ayahWords(r.s, r.a, data[r.s][r.a].arabic).map(wordHTML).join(" ")).join(" ");
      }
    } else {
      rdNav = {
        prev: s > 1 ? { s: s - 1, a: SURAHS[s - 2].ayahs, w: 1e9 } : null,
        next: s < 114 ? { s: s + 1, a: 1, w: 0 } : null
      };
      info = `সূরা ${meta.bn}`;
      if (!missing) {
        const words = [];
        for (let a = 1; a <= meta.ayahs; a++) words.push(...ayahWords(s, a, data[s][a].arabic));
        flow.style.visibility = "hidden";
        const starts = lineStarts(flow, s, words);
        let at = 0;
        for (let i = 0; i < words.length; i++) if (words[i].a < rdPos.a || (words[i].a === rdPos.a && words[i].w <= rdPos.w)) at = i;
        let line = 0;
        while (line + 1 < starts.length && starts[line + 1] <= at) line++;
        const n = rdView.lines, p = Math.floor(line / n), total = Math.ceil(starts.length / n);
        const from = starts[p * n], to = (p + 1) * n < starts.length ? starts[(p + 1) * n] : words.length;
        const slice = words.slice(from, to);
        flow.innerHTML = slice.map(wordHTML).join(" ");
        flow.style.visibility = "";
        if (p === 0) head = surahHeadHTML(s);
        const ref = (i) => ({ s, a: words[i].a, w: words[i].w });
        if (p > 0) rdNav.prev = ref(starts[(p - 1) * n]);
        if (to < words.length) rdNav.next = ref(to);
        shown = Array.from(new Set(slice.map((x) => x.a))).map((a) => ({ s, a }));
        info = `সূরা ${meta.bn} • আয়াত ${bn(shown[0].a)}${shown.length > 1 ? "–" + bn(shown[shown.length - 1].a) : ""} • পাতা ${bn(p + 1)} / ${bn(total)}`;
      }
    }
    if (missing) {
      flow.innerHTML = "";
      el(".rd-msg").innerHTML = `<div class="empty-note">${mushaf ? "এই পৃষ্ঠার সব আয়াত" : "এই সূরা"} এখনো ফোনে সেভ হয়নি।<br>ইন্টারনেট চালু করে আবার খুলুন।</div>`;
    }
    el(".rd-head").innerHTML = head;
    el(".rd-info").textContent = info;

    const trans = el(".rd-trans");
    trans.innerHTML = shown.map((r, i) => (mushaf && need.length > 1 && (i === 0 || shown[i - 1].s !== r.s) ? `<div class="rd-tsurah">সূরা ${SURAHS[r.s - 1].bn}</div>` : "") +
      `<div class="rd-bn" data-k="${r.s}:${r.a}">${esc(data[r.s][r.a].translation)}</div>`).join("");
    trans.hidden = !rdView.bn || !shown.length;

    // তালিকা থেকে সরাসরি যাওয়া
    const jump = el(".rd-jump");
    const count = mushaf ? 604 : meta.ayahs;
    let options = "";
    for (let i = 1; i <= count; i++) options += `<option value="${i}">${mushaf ? "কোরআনের পৃষ্ঠা" : "আয়াত"} ${bn(i)}${mushaf ? "" : "-এ যান"}</option>`;
    jump.innerHTML = options;
    jump.value = mushaf ? page : (!shown.length || shown.some((r) => r.a === rdPos.a) ? rdPos.a : shown[0].a);
    body.querySelectorAll(".rd-step").forEach((b) => { b.disabled = !(Number(b.dataset.step) < 0 ? rdNav.prev : rdNav.next); });
    applyReadFont();
    paneIgnoreUntil = Date.now() + 500;
    if (toTop) body.scrollTop = 0;
    measureHeads();
    if (rdView.mushaf && shown.length) rdLast = { s: shown[0].s, a: shown[0].a };
    refreshMushafFs();
  }

  function setLines(n) {
    rdView.lines = clampLines(n);
    saveView();
    renderEdit();
  }
  function bindEditor(body) {
    body.addEventListener("change", (e) => {
      const t = e.target;
      if (!t.closest(".rd-edit")) return;
      if (t.classList.contains("rd-lines")) setLines(t.value);
      else if (t.classList.contains("rd-mushaf")) { rdView.mushaf = t.checked; saveView(); rdNav = { prev: null, next: null }; document.body.classList.remove("rd-showset"); syncMushafClass(); renderEdit(true); }
      else if (t.classList.contains("rd-showbn")) {
        rdView.bn = t.checked;
        saveView();
        const trans = body.querySelector(".rd-trans");
        trans.hidden = !rdView.bn || !trans.childElementCount;
      } else if (t.classList.contains("rd-jump")) {
        if (rdView.mushaf) goPage(ayahRef(PAGE_STARTS[Number(t.value) - 1]));
        else goPage({ s: readSurah, a: Number(t.value), w: 0 });
      }
    });
    body.addEventListener("click", (e) => {
      if (rdView.mushaf && e.target.closest(".rd-page") && !e.target.closest("button") && !(window.getSelection && String(window.getSelection()))) return openMushafFs();
      const b = e.target.closest("button");
      if (!b || !b.closest(".rd-edit")) return;
      if (b.dataset.step) stepPage(Number(b.dataset.step));
      else if (b.dataset.lines) setLines(rdView.lines + Number(b.dataset.lines));
      else if (b.classList.contains("rd-done")) closeEditor();
    });
    // লেখার মাপ, পর্দার চওড়া বা ফন্ট বদলালে লাইন নতুন করে সাজানো
    const redo = () => { if (rdEditing) renderEdit(); };
    $("rdMinus").addEventListener("click", redo);
    $("rdPlus").addEventListener("click", redo);
    let width = window.innerWidth, timer = 0;
    window.addEventListener("resize", () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      clearTimeout(timer);
      timer = setTimeout(redo, 200);
    });
    if (document.fonts && document.fonts.addEventListener) {
      document.fonts.addEventListener("loadingdone", (e) => {
        if (!(e.fontfaces || []).some((f) => /Scheherazade|Amiri|Naskh/i.test(f.family))) return;
        rdLineCache.clear();
        redo();
      });
    }
  }

  /* ======================= ৪. পছন্দ ======================= */
  function favInnerHTML() {
    const favList = Array.from(favs).sort((a, b) => a - b);
    const bms = (state.bookmarks || []).slice();
    let html = '<div class="dl-title" style="margin:4px 4px 6px">♥ পছন্দের সূরা</div>';
    html += favList.length ? favList.map((n) => {
      const s = SURAHS[n - 1];
      return `<div class="ab-row" data-n="${n}"><div class="ab-num">${bn(n)}</div>
        <div class="ab-info" data-act="open"><div class="ab-name">${s.bn}</div><div class="ab-meta">${s.type} • ${bn(s.ayahs)} আয়াত</div></div>
        <div class="ab-ar">${s.ar}</div>
        <button class="ab-btn fav on" data-act="fav">♥</button>
        <button class="ab-btn play" data-act="play">▶</button></div>`;
    }).join("") : '<div class="empty-note">এখনো কোনো পছন্দের সূরা নেই।<br>"অডিও বুক" বা "রিডিং" ট্যাবে ♥ চাপুন।</div>';
    html += '<div class="dl-title" style="margin:14px 4px 6px">☆ বুকমার্ক করা আয়াত</div>';
    html += bms.length ? bms.map((k) => {
      const [s, a] = k.split(":").map(Number);
      const m = SURAHS[s - 1];
      if (!m) return "";
      return `<div class="ab-row" data-s="${s}" data-a="${a}"><div class="ab-num">${bn(s)}</div>
        <div class="ab-info" data-act="goto"><div class="ab-name">${m.bn}</div><div class="ab-meta">আয়াত ${bn(a)}</div></div>
        <div class="ab-ar">${m.ar}</div></div>`;
    }).join("") : '<div class="empty-note">কোনো বুকমার্ক নেই। পড়ার পাতার ☆ চাপুন।</div>';
    return html;
  }
  function refreshFavSec() { const el = $("favSec"); if (el) el.innerHTML = favInnerHTML(); }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("#favSec [data-act]");
    if (!t) return;
    const row = t.closest(".ab-row");
    if (t.dataset.act === "goto") return openInReader(Number(row.dataset.s), Number(row.dataset.a));
    const n = Number(row.dataset.n);
    if (t.dataset.act === "fav") return toggleFav(n);
    if (t.dataset.act === "open") return openInReader(n, 1);
    if (t.dataset.act === "play") { state.settings.autoPlayNext = true; goToAyah(n, 1, null, true); showToast(`সূরা ${SURAHS[n - 1].bn} শুরু হচ্ছে`); }
  });

  /* ======================= ৫. ডাউনলোড ======================= */
  let allAudioRunning = false, stopAll = false;

  function linkRows(arr) {
    return arr.map(([t, u]) => `<div class="link-row"><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a><span class="go">খুলুন ↗</span></div>`).join("");
  }
  function customRows() {
    if (!customLinks.length) return '<div class="dl-desc" style="padding:6px 0">এখনো নিজের কোনো লিংক যোগ করেননি।</div>';
    return customLinks.map((c, i) => `<div class="link-row"><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a>
      <button class="ab-btn dl ${c.cached ? "done" : ""}" data-cl="save" data-i="${i}" title="অফলাইনে সংরক্ষণ">${c.cached ? "✓" : "⬇"}</button>
      ${c.cached ? `<button class="ab-btn" data-cl="open" data-i="${i}" title="অফলাইন খুলুন">📂</button>` : ""}
      <button class="ab-btn" data-cl="del" data-i="${i}" title="মুছুন">✕</button></div>`).join("");
  }

  async function storageText() {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const e = await navigator.storage.estimate();
        const mb = (x) => Math.round(x / 1048576);
        return `ফোনে ব্যবহার: ${bn(mb(e.usage || 0))} MB • বরাদ্দ জায়গা: প্রায় ${bn(mb(e.quota || 0))} MB`;
      }
    } catch (e) {}
    return "";
  }

  async function renderDownloads() {
    const savedText = (await getSavedSurahNumbers()).length;
    panes.dl.innerHTML = `
      <div class="pane-head"><div class="ab-headrow"><div class="pane-title">⬇ ডাউনলোড</div>
        <button type="button" id="dlSettingsBtn" aria-label="সেটিংস" style="display:flex;align-items:center;gap:6px;padding:7px 13px;border-radius:999px;border:1px solid var(--accent-green);background:var(--bg-card);color:var(--accent-green);font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer">⚙ সেটিংস</button></div>
        <div class="pane-sub" id="dlStorage"></div></div>
      <div class="pane-body">
        <div class="dl-sec"><div class="dl-sec-h">১. পছন্দের সূরা</div><div id="favSec" class="dl-card">${favInnerHTML()}</div></div>
        <div class="dl-sec"><div class="dl-sec-h">২. অফলাইন প্রস্তুতি</div><div id="dlPrep"></div></div>
        <div class="dl-sec"><div class="dl-sec-h">৩. সূরা ও তিলাওয়াত ডাউনলোড</div>
        <div class="dl-card">
          <div class="dl-title">সম্পূর্ণ কুরআন — লেখা (আরবি + বাংলা অনুবাদ + তাফসীর)</div>
          <div class="dl-desc">একবারে ১১৪ সূরার সব লেখা ফোনে সেভ হবে। এরপর ইন্টারনেট ছাড়াই পড়তে পারবেন। সেভ হয়েছে: <b id="dlTextCount">${bn(savedText)}</b> / ১১৪ সূরা।</div>
          <button class="dl-btn" id="dlAllText">⬇ সব সূরার লেখা অফলাইনে সেভ করুন</button>
          <div class="dl-prog" id="dlProgText"><div></div></div><div class="dl-status" id="dlStatText"></div>
        </div>
        <div class="dl-card">
          <div class="dl-title">সম্পূর্ণ কুরআন — অডিও (মিশারি আল-আফাসি)</div>
          <div class="dl-desc">১১৪ সূরার সব আয়াতের অডিও সেভ হবে। এটি বড় (আনুমানিক ৫০০–৬০০ MB), তাই ওয়াইফাই ও যথেষ্ট জায়গা থাকলে করুন। মাঝপথে থামালে পরে আবার চাপলে যেখানে বাকি সেখান থেকে চলবে। সম্পূর্ণ সেভ: <b id="dlAudioCount">${bn(audioDone.size)}</b> / ১১৪ সূরা।</div>
          <button class="dl-btn gold" id="dlAllAudio">⬇ সব সূরার অডিও অফলাইনে সেভ করুন</button>
          <div class="dl-prog" id="dlProgAudio"><div></div></div><div class="dl-status" id="dlStatAudio"></div>
        </div>
        </div>
        <div class="dl-sec"><div class="dl-sec-h">৪. সংরক্ষিত লেখা</div>
        <div class="dl-card">
          <div class="dl-title">হাদীসের বই</div>
          <div class="dl-desc">বইগুলো অনলাইনে নতুন ট্যাবে খুলবে।</div>
          ${linkRows(HADITH_LINKS)}
        </div>
        <div class="dl-card">
          <div class="dl-title">তাফসীর ও কুরআন সম্পদ</div>
          ${linkRows(TAFSIR_LINKS)}
        </div>
        <div class="dl-card">
          <div class="dl-title">আমার বই / তাফসীরের লিংক</div>
          <div class="dl-desc">কোনো PDF বা বইয়ের লিংক এখানে যোগ করুন। ⬇ চাপলে চেষ্টা করবে অফলাইনে সেভ করতে (কিছু সাইট অনুমতি দেয় না — তখন ব্রাউজারের ডাউনলোড ব্যবহার করুন)।</div>
          <input class="link-in" id="clTitle" placeholder="বইয়ের নাম (যেমন: সহীহ বুখারী PDF)" />
          <input class="link-in" id="clUrl" inputmode="url" placeholder="https://..." />
          <button class="dl-btn gold" id="clAdd">+ লিংক যোগ করুন</button>
          <div id="clList" style="margin-top:8px">${customRows()}</div>
          <div class="dl-status" id="clStat"></div>
        </div>
        </div>
      </div>`;
    if (window.guideAudio) window.guideAudio.decorateDownloads($("dlPrep"));
    measureHeads();
    storageText().then((t) => { const el = $("dlStorage"); if (el) el.textContent = t || "অফলাইনে সংরক্ষণের ব্যবস্থাপনা"; });
    $("dlSettingsBtn").addEventListener("click", () => { const b = document.getElementById("openSettingsBtn"); if (b) b.click(); });
    $("dlAllText").addEventListener("click", downloadAllText);
    $("dlAllAudio").addEventListener("click", downloadAllAudio);
    $("clAdd").addEventListener("click", addCustomLink);
    $("clList").addEventListener("click", onCustomClick);
  }

  async function downloadAllText() {
    if (!navigator.onLine) return showToast("ডাউনলোডের জন্য ইন্টারনেট দরকার");
    const btn = $("dlAllText"), bar = $("dlProgText"), fill = bar.firstElementChild, st = $("dlStatText");
    btn.disabled = true; bar.style.display = "block";
    for (let s = 1; s <= 114; s++) {
      await loadSurahData(s);
      const pct = Math.round((s / 114) * 100);
      fill.style.width = pct + "%";
      st.textContent = `সেভ হচ্ছে: ${bn(s)} / ১১৪ সূরা (${bn(pct)}%)`;
    }
    btn.disabled = false;
    const c = (await getSavedSurahNumbers()).length;
    const el = $("dlTextCount"); if (el) el.textContent = bn(c);
    if (typeof refreshOfflineStatsUI === "function") refreshOfflineStatsUI();
    if (c < 114) { st.textContent = `${bn(114 - c)} টি সূরা সেভ হয়নি। ইন্টারনেট ঠিক থাকলে আবার চাপুন।`; return; }
    st.textContent = "✓ ১১৪ সূরার লেখা অফলাইনে সেভ হয়েছে!";
    showToast("সম্পূর্ণ লেখা অফলাইনে সেভ হয়েছে");
  }

  async function downloadAllAudio() {
    const btn = $("dlAllAudio"), bar = $("dlProgAudio"), fill = bar.firstElementChild, st = $("dlStatAudio");
    if (allAudioRunning) { stopAll = true; st.textContent = "থামানো হচ্ছে..."; return; }
    if (!navigator.onLine) return showToast("ডাউনলোডের জন্য ইন্টারনেট দরকার");
    if (!window.confirm("সম্পূর্ণ কুরআনের অডিও প্রায় ৫০০–৬০০ MB। ওয়াইফাই ও জায়গা আছে তো? চালিয়ে যাবেন?")) return;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    allAudioRunning = true; stopAll = false;
    btn.textContent = "■ থামান";
    bar.style.display = "block";
    for (let s = 1; s <= 114 && !stopAll; s++) {
      if (audioDone.has(s)) { fill.style.width = Math.round((s / 114) * 100) + "%"; continue; }
      await saveSurahOffline(s, true, (d, t) => {
        st.textContent = `সূরা ${SURAHS[s - 1].bn} (${bn(s)}/১১৪): ${bn(d)}/${bn(t)} আয়াত`;
        fill.style.width = Math.round(((s - 1 + d / t) / 114) * 100) + "%";
      }, () => stopAll);
      const el = $("dlAudioCount"); if (el) el.textContent = bn(audioDone.size);
    }
    allAudioRunning = false;
    btn.textContent = "⬇ সব সূরার অডিও অফলাইনে সেভ করুন";
    st.textContent = audioDone.size >= 114 ? "✓ সম্পূর্ণ কুরআনের অডিও সেভ হয়েছে!" : `থামানো হয়েছে। সম্পূর্ণ সেভ: ${bn(audioDone.size)} / ১১৪ সূরা`;
    if (typeof refreshOfflineStatsUI === "function") refreshOfflineStatsUI();
  }

  /* ---------- নিজের লিংক ---------- */
  function addCustomLink() {
    const t = $("clTitle").value.trim();
    let u = $("clUrl").value.trim();
    const st = $("clStat");
    if (!t || !u) { st.textContent = "নাম ও লিংক দুটোই দিন"; return; }
    if (!/^https?:\/\//i.test(u)) u = "https://" + u;
    try { new URL(u); } catch (e) { st.textContent = "লিংকটি সঠিক নয়"; return; }
    customLinks.push({ title: t, url: u, cached: false });
    saveJSON(LINKS_KEY, customLinks);
    $("clTitle").value = ""; $("clUrl").value = "";
    $("clList").innerHTML = customRows();
    st.textContent = "✓ যোগ হয়েছে";
  }

  async function onCustomClick(e) {
    const b = e.target.closest("[data-cl]");
    if (!b) return;
    const i = Number(b.dataset.i), c = customLinks[i], st = $("clStat");
    if (!c) return;
    if (b.dataset.cl === "del") {
      try { if ("caches" in window) { const ch = await caches.open(BOOK_CACHE); await ch.delete(c.url); } } catch (er) {}
      customLinks.splice(i, 1);
    } else if (b.dataset.cl === "save") {
      if (!navigator.onLine) { st.textContent = "ইন্টারনেট দরকার"; return; }
      st.textContent = "ডাউনলোড হচ্ছে...";
      try {
        const r = await fetch(c.url);
        if (!r.ok) throw new Error("bad");
        const ch = await caches.open(BOOK_CACHE);
        await ch.put(c.url, r);
        c.cached = true;
        st.textContent = "✓ অফলাইনে সেভ হয়েছে";
      } catch (er) {
        st.textContent = "এই সাইট থেকে সরাসরি সেভ করা গেল না (সাইট অনুমতি দেয় না)। লিংকে ঢুকে ব্রাউজারের ডাউনলোড ব্যবহার করুন।";
      }
    } else if (b.dataset.cl === "open") {
      try {
        const ch = await caches.open(BOOK_CACHE);
        const r = await ch.match(c.url);
        if (r) { const blob = await r.blob(); window.open(URL.createObjectURL(blob), "_blank"); }
      } catch (er) { st.textContent = "খোলা গেল না"; }
      return;
    }
    saveJSON(LINKS_KEY, customLinks);
    $("clList").innerHTML = customRows();
  }

  /* ---------- স্ক্রল করলে হেডার/ফুটার/প্লেয়ার লুকানো (সব ট্যাবে) ---------- */
  let paneIgnoreUntil = 0;
  const lastTop = new WeakMap();
  function chromeHide() { document.body.classList.add("scroll-hide-chrome"); }
  function chromeShow() { document.body.classList.remove("scroll-hide-chrome"); }
  Object.values(panes).forEach((pane) => {
    pane.addEventListener("scroll", (e) => {
      const el = e.target;
      if (!el.classList || !el.classList.contains("pane-body")) return;
      if (pane === panes.read && rdEditing) return;
      if (Date.now() < paneIgnoreUntil) { lastTop.set(el, el.scrollTop); return; }
      const prev = lastTop.get(el) || 0;
      const cur = el.scrollTop;
      lastTop.set(el, cur);
      const ph = parseInt(getComputedStyle(pane).getPropertyValue("--ph")) || 130;
      if (pane === panes.read) { if (cur > 6 && Math.abs(cur - prev) >= 6) chromeHide(); }
      else if (cur <= ph) chromeShow();
      else if (Math.abs(cur - prev) >= 6) chromeHide();
      if (pane === panes.read) updateVisibleAyah();
    }, true);
  });
  function measureHeads() {
    Object.values(panes).forEach((p) => {
      const h = p.querySelector(".pane-head");
      if (h) p.style.setProperty("--ph", h.offsetHeight + "px");
    });
  }
  window.addEventListener("resize", measureHeads);

  /* ---------- রিডিং মোড: ট্যাপে ফুল স্ক্রিন, সোয়াইপে সূরা বদল ---------- */
  (function setupReadGestures() {
    const body = () => $("rdBody");
    let sx = 0, sy = 0, st = 0, moved = false;
    panes.read.addEventListener("touchstart", (e) => {
      if (!e.target.closest("#rdBody") || e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); moved = false;
    }, { passive: true });
    panes.read.addEventListener("touchmove", (e) => {
      if (!e.touches.length) return;
      if (Math.abs(e.touches[0].clientX - sx) > 10 || Math.abs(e.touches[0].clientY - sy) > 10) moved = true;
    }, { passive: true });
    panes.read.addEventListener("touchend", (e) => {
      if (!e.target.closest("#rdBody") || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      const swiped = Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2;
      if (rdEditing) { // এডিট মোডে সোয়াইপ = এক আয়াত আগে/পরে
        if (swiped && !e.target.closest("textarea, select, input, label")) stepPage(dx < 0 ? 1 : -1);
        return;
      }
      if (swiped) {
        const next = dx < 0 ? readSurah + 1 : readSurah - 1;
        if (next >= 1 && next <= 114) { readSurah = next; renderReading(true); showToast(`সূরা ${SURAHS[next - 1].bn}`); }
        return;
      }
      if (!moved && Date.now() - st < 400 && !e.target.closest("button")) {
        document.body.classList.toggle("scroll-hide-chrome");
      }
    }, { passive: true });
    // ডেস্কটপ: ক্লিকে টগল
    panes.read.addEventListener("click", (e) => {
      if (e.pointerType === "touch" || "ontouchstart" in window || rdEditing) return;
      if (e.target.closest("#rdBody") && !e.target.closest("button")) document.body.classList.toggle("scroll-hide-chrome");
    });
  })();

  /* ---------- রিডিং মোড: অডিওর সাথে আরবি আয়াত ট্র্যাক ---------- */
  function setNowChip(a) {
    const chip = $("rdNowText");
    if (!chip) return;
    const meta = SURAHS[readSurah - 1];
    chip.textContent = `সূরা ${meta.bn}` + (a ? ` • আয়াত ${bn(a)} / ${bn(meta.ayahs)}` : "");
  }
  /* সূরা + আয়াত বেছে নেওয়ার পিকার (রিডিং ট্যাবের চিপে চাপলে) */
  function openRdPicker() {
    if (document.getElementById("rdPicker")) return;
    const wrap = document.createElement("div");
    wrap.id = "rdPicker";
    wrap.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center";
    const box = document.createElement("div");
    box.style.cssText = "background:var(--bg-secondary);color:var(--text-primary);width:100%;max-width:560px;max-height:82vh;border-radius:18px 18px 0 0;border:1px solid var(--border-subtle);display:flex;flex-direction:column;font-family:inherit";
    wrap.appendChild(box);
    let sel = readSurah;
    const close = () => wrap.remove();
    function showSurahs() {
      box.innerHTML = `<div style="padding:12px 14px;display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--border-subtle)"><b style="flex:1;color:var(--accent-gold)">সূরা বেছে নিন</b><button type="button" data-x style="font-family:inherit">✕</button></div><div style="overflow-y:auto;padding:8px 10px 24px">${SURAHS.map((m) => `<button type="button" data-s="${m.n}" style="display:flex;width:100%;justify-content:space-between;padding:10px 8px;margin:0 0 4px;border-radius:10px;border:1px solid ${m.n === readSurah ? "var(--accent-gold)" : "transparent"};background:var(--bg-card);color:inherit;font-family:inherit;font-size:15px;text-align:left"><span>${bn(m.n)}. ${m.bn}</span><span style="color:var(--text-muted)">${bn(m.ayahs)} আয়াত</span></button>`).join("")}</div>`;
      const cur = box.querySelector(`[data-s="${readSurah}"]`);
      if (cur) cur.scrollIntoView({ block: "center" });
    }
    function showAyahs(n) {
      sel = n; const m = SURAHS[n - 1]; let g = "";
      for (let a = 1; a <= m.ayahs; a++) g += `<button type="button" data-a="${a}" style="padding:10px 0;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-card);color:inherit;font-family:inherit;font-size:15px">${bn(a)}</button>`;
      box.innerHTML = `<div style="padding:12px 14px;display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--border-subtle)"><button type="button" data-back style="font-family:inherit">← সূরা</button><b style="flex:1;color:var(--accent-gold)">${m.bn} — আয়াত নম্বর</b><button type="button" data-x style="font-family:inherit">✕</button></div><div style="overflow-y:auto;padding:10px 10px 24px;display:grid;grid-template-columns:repeat(5,1fr);gap:6px">${g}</div>`;
    }
    async function go(n, a) {
      close();
      if (rdEditing) { readSurah = n; $("rdSurah").value = n; goPage({ s: n, a, w: 0 }); return; }
      if (n !== readSurah) { readSurah = n; await renderReading(true); }
      const row = $("rdBody").querySelector(`.rd-ayah[data-a="${a}"]`);
      paneIgnoreUntil = Date.now() + 1100;
      if (row) $("rdBody").scrollTop = Math.max(0, row.offsetTop - 52);
      setNowChip(a);
      document.body.classList.add("scroll-hide-chrome");
    }
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-x]")) return close();
      if (e.target.closest("[data-back]")) return showSurahs();
      const sb = e.target.closest("[data-s]"); if (sb) return showAyahs(Number(sb.dataset.s));
      const ab = e.target.closest("[data-a]"); if (ab) go(sel, Number(ab.dataset.a));
    });
    wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
    document.body.appendChild(wrap);
    showSurahs();
  }
  document.addEventListener("click", (e) => { if (e.target.closest("#rdNowBtn")) openRdPicker(); });
  function updateVisibleAyah() {
    const body = $("rdBody");
    if (!body || (state.isAudioPlaying && readSurah === state.surah)) return;
    const rows = body.querySelectorAll(".rd-ayah");
    const top = body.getBoundingClientRect().top + (document.body.classList.contains("scroll-hide-chrome") ? 40 : parseInt(getComputedStyle(panes.read).getPropertyValue("--ph")) || 130);
    let found = 0;
    for (const r of rows) { if (r.getBoundingClientRect().bottom > top + 10) { found = Number(r.dataset.a); break; } }
    setNowChip(found || 1);
  }
  let lastTracked = 0;
  function trackReading(scroll) {
    if (currentTab !== "read" || rdEditing) return;
    const playing = !audioEl.paused && !audioEl.ended;
    if ((playing || state.isAudioPlaying) && state.surah !== readSurah) {
      readSurah = state.surah;
      renderReading(true).then(() => trackReading(true));
      return;
    }
    const body = $("rdBody");
    if (!body) return;
    const active = (readSurah === state.surah && (playing || audioEl.currentTime > 0)) ? state.ayah : 0;
    body.querySelectorAll(".rd-ayah.playing").forEach((x) => x.classList.remove("playing"));
    if (!active) return;
    const row = body.querySelector(`.rd-ayah[data-a="${active}"]`);
    if (!row) return;
    row.classList.add("playing");
    setNowChip(active);
    if (scroll || active !== lastTracked) {
      lastTracked = active;
      paneIgnoreUntil = Date.now() + 1100;
      row.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  ["loadstart", "play", "pause"].forEach((ev) => audioEl.addEventListener(ev, () => trackReading(false)));


  /* ======================= শিক্ষা: কিভাবে কোরআন পড়তে হয় ======================= */
  // L = অক্ষর, nm = আরবি নাম, bn = বাংলা নাম, c = বাংলা ধ্বনি (হরকতের উদাহরণের জন্য), sd = উচ্চারণ ইঙ্গিত, v = শুধু স্বর (হরকত-বাহক)
  const LETTERS = [
    { L: "ا", nm: "أَلِف", bn: "আলিফ", sd: "আ / অ (হরকত বসে না, সাথী অক্ষর)", v: 1 },
    { L: "ب", nm: "بَاء", bn: "বা", c: "ব", sd: "ব" },
    { L: "ت", nm: "تَاء", bn: "তা", c: "ত", sd: "ত" },
    { L: "ث", nm: "ثَاء", bn: "ছা", c: "ছ", sd: "ইংরেজি th (think) / হালকা ছ" },
    { L: "ج", nm: "جِيم", bn: "জীম", c: "জ", sd: "জ" },
    { L: "ح", nm: "حَاء", bn: "হা", c: "হ", sd: "গলার ভেতর থেকে মোটা হ" },
    { L: "خ", nm: "خَاء", bn: "খা", c: "খ", sd: "গলা থেকে ঘন খ (ঘর্ষণ)" },
    { L: "د", nm: "دَال", bn: "দাল", c: "দ", sd: "দ" },
    { L: "ذ", nm: "ذَال", bn: "যাল", c: "য", sd: "ইংরেজি th (the) / হালকা য" },
    { L: "ر", nm: "رَاء", bn: "রা", c: "র", sd: "র" },
    { L: "ز", nm: "زَاي", bn: "যা", c: "য", sd: "ইংরেজি z" },
    { L: "س", nm: "سِين", bn: "সীন", c: "স", sd: "স (চিকন)" },
    { L: "ش", nm: "شِين", bn: "শীন", c: "শ", sd: "শ" },
    { L: "ص", nm: "صَاد", bn: "ছোয়াদ", c: "ছ", sd: "ভারী/মোটা স" },
    { L: "ض", nm: "ضَاد", bn: "দ্বোয়াদ", c: "দ্ব", sd: "ভারী/মোটা দ" },
    { L: "ط", nm: "طَاء", bn: "ত্বোয়া", c: "ত্ব", sd: "ভারী/মোটা ত" },
    { L: "ظ", nm: "ظَاء", bn: "জ্বোয়া", c: "জ্ব", sd: "ভারী/মোটা য" },
    { L: "ع", nm: "عَيْن", bn: "আইন", sd: "গলার গভীর থেকে আ/ই/উ", v: 1 },
    { L: "غ", nm: "غَيْن", bn: "গাইন", c: "গ", sd: "গলা থেকে ঘন গ (গড়গড়)" },
    { L: "ف", nm: "فَاء", bn: "ফা", c: "ফ", sd: "ফ" },
    { L: "ق", nm: "قَاف", bn: "ক্বাফ", c: "ক্ব", sd: "গলার শেষ থেকে মোটা ক" },
    { L: "ك", nm: "كَاف", bn: "কাফ", c: "ক", sd: "ক (চিকন)" },
    { L: "ل", nm: "لَام", bn: "লাম", c: "ল", sd: "ল" },
    { L: "م", nm: "مِيم", bn: "মীম", c: "ম", sd: "ম" },
    { L: "ن", nm: "نُون", bn: "নূন", c: "ন", sd: "ন" },
    { L: "و", nm: "وَاو", bn: "ওয়াও", c: "ওয়", sd: "ওয়" },
    { L: "ه", nm: "هَاء", bn: "হা", c: "হ", sd: "হালকা হ (মুখ থেকে)" },
    { L: "ء", nm: "هَمْزَة", bn: "হামযাহ", sd: "কণ্ঠ থামিয়ে আ/ই/উ", v: 1 },
    { L: "ي", nm: "يَاء", bn: "ইয়া", c: "ইয়", sd: "ই / ইয়" }
  ];
  let lnSel = 1; // নির্বাচিত অক্ষর (ب)

  const F = "َ", K = "ِ", D = "ُ", FT = "ً", KT = "ٍ", DT = "ٌ", SK = "ْ", SH = "ّ";
  function sylRows(it) {
    const L = it.L;
    const bnv = (kind) => {
      if (it.v) return ({ f: "আ", k: "ই", d: "উ", ft: "আন", kt: "ইন", dt: "উন" })[kind];
      return ({ f: it.c + "া", k: it.c + "ি", d: it.c + "ু", ft: it.c + "ান", kt: it.c + "িন", dt: it.c + "ুন" })[kind];
    };
    const rows = [
      { t: "জবর (যবর)", a: L + F, b: bnv("f"), n: "ছোট আ-কার" },
      { t: "জের (যের)", a: L + K, b: bnv("k"), n: "ছোট ই-কার" },
      { t: "পেশ", a: L + D, b: bnv("d"), n: "ছোট উ-কার" },
      { t: "জোড়া জবর", a: L + FT, b: bnv("ft"), n: "আন" },
      { t: "জোড়া জের", a: L + KT, b: bnv("kt"), n: "ইন" },
      { t: "জোড়া পেশ", a: L + DT, b: bnv("dt"), n: "উন" }
    ];
    if (!it.v) {
      rows.push({ t: "সুকুন (সাকিন)", a: "أ" + F + L + SK, b: "আ" + it.c + "্", n: "স্বরহীন, আগের অক্ষরের সাথে মিশে" });
      rows.push({ t: "তাশদীদ (দ্বিত্ব)", a: "أ" + F + L + SH + F, b: "আ" + it.c + "্" + it.c + "া", n: "অক্ষর দুইবার, জোর দিয়ে" });
    }
    return rows;
  }

  function speak(text, rate, el) {
    // অ্যাপের সাথে থাকা অডিও ফাইল (অফলাইন) থাকলে সেটাই বাজবে
    if (window.guideAudio && window.guideAudio.has(text)) return window.guideAudio.tap(el, { text });
    try {
      if (!("speechSynthesis" in window)) { showToast("এই ব্রাউজারে ভয়েস সাপোর্ট নেই"); return; }
      stopRecitation();
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ar-SA";
      u.rate = rate || 0.55;
      const v = window.speechSynthesis.getVoices().find((x) => /^ar/i.test(x.lang));
      if (v) u.voice = v;
      else if (window.speechSynthesis.getVoices().length) showToast("ফোনে আরবি ভয়েস নেই: সেটিংস > টেক্সট-টু-স্পিচ-এ Arabic যোগ করুন");
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function buildLearnPane() {
    const sec = (h, body) => `<div class="ln-sec"><div class="ln-h">${h}</div>${body}</div>`;
    panes.learn.innerHTML = `
      <div class="pane-head"><div style="display:flex;align-items:center;gap:8px"><button class="ln-back" id="lnBack">← ফিরে যান</button>
        <div class="pane-title" style="font-size:16px">🎓 কোরআন পড়া শিখুন</div></div>
        <div class="pane-sub">নতুনদের জন্য: অক্ষর → হরকত → নিয়ম। যেকোনো অক্ষর বা চিহ্নে ট্যাপ করলে ভয়েস শোনাবে 🔊</div></div>
      <div class="pane-body" id="lnBody">
        ${sec("১. কোরআন পড়ার মূল নিয়ম", `<ol class="ln-list">
          <li>আরবি লেখা <b>ডান থেকে বামে</b> পড়তে হয়।</li>
          <li>প্রথমে <b>২৯টি আরবি অক্ষর</b> চিনুন ও সঠিক উচ্চারণস্থান (মাখরাজ) থেকে পড়ুন।</li>
          <li>তারপর <b>হরকত</b> (জবর, জের, পেশ) শিখুন — এগুলো অক্ষরের উচ্চারণ ঠিক করে।</li>
          <li>এরপর <b>তানউইন, সুকুন, তাশদীদ ও মাদ্দ</b> (টানা) শিখুন।</li>
          <li>আয়াত পড়ার সময় <b>ধীরে ও স্পষ্ট</b> পড়ুন, তাড়াহুড়া করবেন না (তারতীল)।</li>
          <li>আয়াতের শেষে সংখ্যাসহ গোল চিহ্ন (যেমন <span class="ayah-end-badge" style="font-size:18px">١</span>) এলে থামুন।</li>
          <li>শুরুতে একজন শিক্ষক বা ক্বারীর তিলাওয়াত <b>শুনে শুনে</b> শিখুন।</li></ol>
          <div class="ln-note">দ্রষ্টব্য: নিচের অক্ষরের অডিও কম্পিউটার-তৈরি (ইন্টারনেট ছাড়াও বাজে)। শুধু প্রাথমিক ধারণার জন্য। নির্ভুল উচ্চারণের জন্য "রিডিং" ট্যাবে ক্বারীর আসল তিলাওয়াত শুনুন (▶ শুনুন) ও শিক্ষকের কাছে শিখুন।</div>`)}
        ${sec("২. আরবি বর্ণমালা (২৯টি অক্ষর) 🔊", `<div class="ln-p">অক্ষরে ট্যাপ করুন — নাম শোনা যাবে। ডান থেকে বামে সাজানো।</div>
          <div class="ln-grid" id="lnLetters">${LETTERS.map((it, i) => `<div class="ln-card ${i === lnSel ? "sel" : ""}" data-i="${i}" data-clip="${it.nm}">
            <div class="ln-ar">${it.L}</div><div class="ln-nm">${it.bn}</div><div class="ln-sd">${it.sd}</div></div>`).join("")}</div>
          <div class="ln-note">ভারী (মোটা) অক্ষর ৭টি: <b>خ ص ض غ ط ق ظ</b> — মুখ ভরে মোটা সুরে পড়তে হয়। বাকিগুলো চিকন।</div>`)}
        ${sec("৩. হরকত ও চিহ্ন — অক্ষর বেছে শিখুন 🔊", `<div class="ln-p">নিচে অক্ষর বাছুন (অথবা উপরের বর্ণমালা থেকে ট্যাপ করুন)। তারপর প্রতিটি হরকতে ট্যাপ করে শুনুন।</div>
          <select class="ln-sel" id="lnPick">${LETTERS.map((it, i) => `<option value="${i}" ${i === lnSel ? "selected" : ""}>${it.L}  —  ${it.bn}</option>`).join("")}</select>
          <div class="ln-sylgrid" id="lnSyl"></div>`)}
        ${sec("৪. হরকতের পরিচয়", `<ul class="ln-list">
          <li><span class="ln-sym">ـَ</span> <b>জবর (ফাতহা)</b> — অক্ষরের উপরে ছোট দাগ; ছোট "আ" শব্দ। যেমন: <b>بَ = বা (ছোট)</b></li>
          <li><span class="ln-sym">ـِ</span> <b>জের (কাসরা)</b> — অক্ষরের নিচে দাগ; "ই"। যেমন: <b>بِ = বি</b></li>
          <li><span class="ln-sym">ـُ</span> <b>পেশ (দ্বাম্মা)</b> — উপরে ছোট "و" আকৃতি; "উ"। যেমন: <b>بُ = বু</b></li>
          <li><span class="ln-sym">ـً ـٍ ـٌ</span> <b>তানউইন (জোড়া হরকত)</b> — শব্দের শেষে; জোড়া জবর = "আন", জোড়া জের = "ইন", জোড়া পেশ = "উন"।</li>
          <li><span class="ln-sym">ـْ</span> <b>সুকুন (জযম)</b> — স্বরহীন। অক্ষরটি আগের অক্ষরের সাথে মিলিয়ে পড়ুন। যেমন: <b>أَبْ = আব্</b></li>
          <li><span class="ln-sym">ـّ</span> <b>তাশদীদ</b> — অক্ষর দুইবার; জোর দিয়ে। যেমন: <b>رَبَّ = রাব্বা</b></li>
          <li><span class="ln-sym">ـٰ ـٖ ـٗ</span> <b>খাড়া জবর, খাড়া জের, উল্টা পেশ</b> — টেনে পড়তে হয় (মাদ্দ)।</li></ul>`)}
        ${sec("৫. মাদ্দ (টেনে পড়া) 🔊", `<div class="ln-p">জবরের পরে <b>আলিফ ا</b>, জেরের পরে <b>ইয়া ي (সাকিন)</b>, পেশের পরে <b>ওয়াও و (সাকিন)</b> এলে সুর <b>২ আলিফ (প্রায় ২ মাত্রা)</b> টেনে পড়তে হয়।</div>
          <div class="ln-sylgrid" id="lnMadd"></div>`)}
        ${sec("৬. তাজবীদের প্রাথমিক নিয়ম", `<ul class="ln-list">
          <li><b>নূন সাকিন / তানউইন</b>-এর পরে অক্ষর অনুযায়ী ৪ নিয়ম: <b>ইযহার</b> (স্পষ্ট), <b>ইদগাম</b> (মিলিয়ে), <b>ইকলাব</b> (ম-এ রূপান্তর), <b>ইখফা</b> (গোপন)।</li>
          <li><b>গুন্নাহ</b> — নাক দিয়ে প্রায় ২ মাত্রা সুর; যেমন <b>ন্ ও ম্ তাশদীদ</b>-এ। (এই অ্যাপে গুন্নাহ কমলা রঙে দেখানো হয়।)</li>
          <li><b>কলকলা</b> — <b>ق ط ب ج د</b> সাকিন হলে হালকা ঝংকার দিয়ে পড়তে হয়।</li>
          <li><b>মোটা ও চিকন</b> — ভারী ৭ অক্ষর মোটা সুরে, বাকিগুলো চিকন সুরে।</li>
          <li><b>থামার চিহ্ন (ওয়াকফ)</b>: <span class="ln-sym">م</span> অবশ্যই থামুন, <span class="ln-sym">لا</span> থামবেন না, <span class="ln-sym">ج</span> থামা ও না-থামা দুটোই জায়েয, <span class="ln-sym">ۖ ۗ</span> থামা উত্তম/থামা না থামা সমান ইত্যাদি।</li></ul>
          <div class="ln-note">তাজবীদের বিস্তারিত নিয়ম ও অনুশীলনের জন্য একজন যোগ্য শিক্ষকের কাছে শিখুন।</div>`)}
        ${sec("৭. অনুশীলনের ধাপ", `<ol class="ln-list"><li>প্রতিদিন ৫–১০ মিনিট অক্ষর চেনা।</li><li>অক্ষর + জবর/জের/পেশ পড়ুন।</li><li>ছোট সূরা (আল-ফাতিহা, আল-ইখলাস) অডিও শুনে শুনে পড়ুন: "রিডিং" ট্যাবে ▶ শুনুন।</li><li>"অডিও বুক" ট্যাবে একটানা তিলাওয়াত শুনুন।</li></ol>`)}
      </div>`;
    $("lnBack").addEventListener("click", goBack);
    $("lnLetters").addEventListener("click", (e) => {
      const c = e.target.closest(".ln-card");
      if (!c) return;
      const i = Number(c.dataset.i);
      lnSel = i;
      $("lnLetters").querySelectorAll(".ln-card").forEach((x) => x.classList.toggle("sel", Number(x.dataset.i) === i));
      $("lnPick").value = i;
      renderSyl();
      speak(LETTERS[i].nm, undefined, c);
    });
    $("lnPick").addEventListener("change", (e) => {
      lnSel = Number(e.target.value);
      $("lnLetters").querySelectorAll(".ln-card").forEach((x) => x.classList.toggle("sel", Number(x.dataset.i) === lnSel));
      renderSyl();
    });
    $("lnSyl").addEventListener("click", sylClick);
    $("lnMadd").addEventListener("click", sylClick);
    renderSyl();
  }
  function sylClick(e) {
    const s = e.target.closest("[data-say]");
    if (s) speak(s.dataset.say, undefined, s);
  }
  function renderSyl() {
    const it = LETTERS[lnSel];
    $("lnSyl").innerHTML = sylRows(it).map((r) => `<div class="ln-syl" data-say="${r.a}">
      <div class="ln-ar">${r.a}</div><div class="ln-bn">${r.b}</div><div class="ln-lbl">${r.t}</div></div>`).join("");
    const base = it.v && it.L === "ا" ? LETTERS[1] : it; // আলিফ নিজে বাহক নয়
    const c = base.v ? "" : base.c;
    const m = [
      { a: base.L + F + "ا", b: base.v ? "আ (টানা)" : c + "া (টানা)", t: "জবর + আলিফ" },
      { a: base.L + K + "ي", b: base.v ? "ঈ (টানা)" : c + "ী (টানা)", t: "জের + ইয়া" },
      { a: base.L + D + "و", b: base.v ? "ঊ (টানা)" : c + "ূ (টানা)", t: "পেশ + ওয়াও" }
    ];
    $("lnMadd").innerHTML = m.map((r) => `<div class="ln-syl" data-say="${r.a}"><div class="ln-ar">${r.a}</div><div class="ln-bn">${r.b}</div><div class="ln-lbl">${r.t}</div></div>`).join("");
  }
  function openGuide(id) {
    // সময়/কিবলা পাতা দেখার সময় তিলাওয়াত চলতে থাকবে
    if (!["clock", "times", "qibla"].includes(id)) stopRecitation();
    currentTab = id;
    chromeShowSafe();
    document.body.classList.add("learn-open");
    tabBar.querySelectorAll(".app-tab").forEach((x) => x.classList.toggle("active", x.dataset.tab === "home"));
    Object.keys(panes).forEach((k) => panes[k].classList.toggle("open", k === id));
    pushView();
    syncHomeMenu();
    setTimeout(measureHeads, 30);
  }

  /* ======================= সালাত • অজু • দোয়া (লেখা: guides.js) ======================= */
  function guideSection(c) {
    const items = (tag, arr) => `<${tag} class="ln-list">${arr.map((x) => `<li>${x}</li>`).join("")}</${tag}>`;
    let h = `<div class="ln-sec"><div class="ln-h">${c.h}</div>`;
    if (c.p) h += `<div class="ln-p">${c.p}</div>`;
    if (c.table) h += `<table class="g-table"><thead><tr>${c.table.head.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${c.table.rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    if (c.ol) h += items("ol", c.ol);
    if (c.ul) h += items("ul", c.ul);
    if (c.duas) h += c.duas.map((d) => `<div class="g-dua"><div class="g-dua-t">${d.t}</div>
      <button type="button" class="g-ar" ${d.ayah ? `data-ayah="${d.ayah.join(":")}"` : `data-say="${esc(d.speak || d.ar)}"`}>${d.ar}</button>
      <div class="g-say">${d.say}</div><div class="g-mean">অর্থ: ${d.bn}</div><div class="g-src">${d.src}</div></div>`).join("");
    if (c.surahs) h += `<div class="g-surahs">${c.surahs.map(([n, label, a]) => `<button type="button" data-surah="${n}" data-a="${a || 1}">📖 ${label}</button>`).join("")}</div>`;
    if (c.note) h += `<div class="ln-note">${c.note}</div>`;
    return h + `</div>`;
  }
  function buildGuidePanes() {
    const G = window.QURAN_GUIDES || {};
    Object.keys(G).forEach((id) => {
      const g = G[id], p = panes[id];
      if (!p) return;
      p.innerHTML = `<div class="pane-head"><div style="display:flex;align-items:center;gap:8px"><button class="ln-back" data-back="1">← ফিরে যান</button>
          <div class="pane-title" style="font-size:16px">${g.icon} ${g.title}</div></div>
          <div class="pane-sub">${g.sub}</div></div>
        <div class="pane-body">${g.sections.map(guideSection).join("")}</div>`;
      p.addEventListener("click", (e) => {
        if (e.target.closest("[data-back]")) return goBack();
        const rec = e.target.closest("[data-ayah]");
        if (rec && window.guideAudio) return window.guideAudio.tap(rec, { ayah: rec.dataset.ayah.split(":").map(Number) });
        const say = e.target.closest("[data-say]");
        if (say) return speak(say.dataset.say, undefined, say);
        const sb = e.target.closest("[data-surah]");
        if (sb) openInReader(Number(sb.dataset.surah), Number(sb.dataset.a));
      });
    });
  }

  document.getElementById("homeMenu").addEventListener("click", (e) => {
    const card = e.target.closest("[data-open]");
    if (!card) return;
    const id = card.dataset.open;
    if (id === "surah") openDrawer("surahDrawer");
    else openGuide(id);
  });

  // ফোনের ব্যাক বাটন: আগে ফুল স্ক্রিন/ড্রয়ার বন্ধ, তারপর মূল মেনু
  try { history.replaceState(null, ""); } catch (e) {}
  window.addEventListener("popstate", () => {
    const away = () => currentTab !== "home" || readerOpen;
    if (isSyncFullscreenOpen) { closeSyncFullscreen(); pushView(); return; }
    if (state.isFullscreenArabic) { closeFullscreenArabic(); pushView(); return; }
    if (document.querySelector(".modal-panel.open")) { closeDrawers(); if (away()) pushView(); return; }
    if (fsmEl) { closeMushafFs(); return; }
    if (rdEditing) { if (rdView.mushaf) { goMenu(); return; } closeEditor(); pushView(); return; }
    if (away()) goMenu();
  });
  try { if ("speechSynthesis" in window) window.speechSynthesis.getVoices(); } catch (e) {}

  /* ---------- শুরু ---------- */
  buildAudioPane();
  buildReadPane();
  buildLearnPane();
  buildGuidePanes();
  syncHomeMenu();
  measureHeads();
  if (typeof refreshOfflineStatsUI === "function") refreshOfflineStatsUI();
  window.__quranTabs = { switchTab, pushView, showReader, goMenu, goBack, isReader: () => currentTab === "home" && readerOpen };
  window.__quranAudio = {
    toast: showToast,
    pauseMain: stopRecitation,
    source: (s, a) => getAudioSourceForAyah(s, a, true),
    isCached: isAyahAudioCached,
    ayahCount: (n) => SURAHS[n - 1].ayahs,
    cacheAyah: async (s, a) => ("caches" in window ? cacheAyahAudio(await caches.open(AUDIO_CACHE_NAME), s, a) : false),
    loadText: loadSurahData,
    isTextSaved: async (n) => { const v = await getSurahFromDB(n); return !!v && Object.keys(v).length >= SURAHS[n - 1].ayahs; },
    savedTextCount: async () => (await getSavedSurahNumbers()).length
  };
  window.dispatchEvent(new Event("quran:tabs-ready"));
})();


      renderCurrentPage();
    })();
  