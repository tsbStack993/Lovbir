/* =========================================================
   Love Birds MM — demo data
   Every piece of sample content lives here so the demo can be
   pre-loaded without a backend or database.
   ========================================================= */

(function () {
  "use strict";

  window.LOVE_BIRDS_DATA = {
    demo: {
      name1: "မင်းထက်",
      name2: "သဇင်",
      startDate: "2022-02-14",
      moment: "anniversary",
      tone: "sweet",
      theme: "classic",
      reveal: "envelope",
      music: true
    },

    /* Placeholder "photos" are rendered as inline SVG illustrations.
       A FileReader image can replace any of them from the builder. */
    photos: [
      {
        id: "demo-photo-1",
        art: "first-meet",
        caption: "ပထမဆုံး တွေ့ခဲ့တဲ့နေ့",
        isExample: true
      },
      {
        id: "demo-photo-2",
        art: "beach",
        caption: "ပင်လယ်ကမ်းခြေခရီး",
        isExample: true
      },
      {
        id: "demo-photo-3",
        art: "movie-night",
        caption: "ကျွန်တော်တို့ရဲ့ ပထမဆုံး ရုပ်ရှင်ကြည့်ခဲ့တဲ့ည",
        isExample: true
      },
      {
        id: "demo-photo-4",
        art: "birthday",
        caption: "မွေးနေ့ကိတ်လေးနဲ့",
        isExample: true
      }
    ],

    sampleMessages: {
      sweet: [
        "မင်းနဲ့ တွေ့ခဲ့တဲ့နေ့ကစပြီး ကိုယ့်ဘဝက ပိုလှလာတယ်။",
        "ဘယ်လောက်ပင်ပန်းပန်း မင်းရဲ့ အပြုံးလေးတစ်ခုနဲ့ ပျောက်သွားတယ်။",
        "နောက်ထပ် နှစ်ပေါင်းများစွာ လက်တွဲပြီး လျှောက်သွားကြမယ်နော်။"
      ],
      funny: [
        "မင်းက ကိုယ့်ရဲ့ wifi လိုပဲ၊ မရှိရင် ဘဝက မပြည့်စုံဘူး 😄",
        "အစားအသောက်ပြိုင်ပွဲမှာ မင်းနိုင်ခဲ့ပေမယ့် ကိုယ့်နှလုံးသားမှာ မင်းက အမြဲ ပထမ။",
        "မင်းနဲ့ အတူနေရင် အချိန်တွေ မြန်လွန်းတယ်၊ ဒါပေမယ့် မင်းရဲ့ ထမင်းချက်နည်းကတော့ အချိန်မကုန်ဘူး 😅"
      ],
      poetic: [
        "လမင်းကို ကြည့်တိုင်း မင်းကိုသတိရတယ်၊ ကြယ်တွေကြားမှာ မင်းက အလင်းဆုံးပါ။",
        "အချိန်တွေ ကုန်လွန်သွားပေမယ့် ချစ်စိတ်ကတော့ နေ့တိုင်း ပိုနက်ရှိုင်းလာတယ်။",
        "မင်းရဲ့ အပြုံးက နွေဦးလေပြေလို၊ ကိုယ့်ရင်ခုန်သံကိုတော့ နှင်းဆီပန်းတွေထက် ပိုလှစေတယ်။"
      ]
    },

    tones: [
      { id: "sweet", label: "ချစ်စရာ", emoji: "🥰" },
      { id: "funny", label: "ရယ်စရာ", emoji: "😄" },
      { id: "poetic", label: "ကဗျာဆန်", emoji: "🌙" }
    ],

    closing: {
      anniversary: "Happy Anniversary ချစ်လေး 🤍",
      monthsary: "Happy Monthsary ချစ်လေး 🤍"
    }
  };
})();
