/* PlamoRoom — 日本語・英語の切り替え（Cookieなし、localStorageだけ）。Takt Time Count のページと同じ作り */
(function () {
  var SITE_CONFIG = {
  "appStoreUrl": "",
  "contactFormUrl": "https://forms.gle/AAmj7cQxFMAZPUiUA"
};
  var SUPPORTED = ["ja", "en"];
  var STORAGE_KEY = "plamoroom_lang";
  var T = {
  "ja": {
    "title_home": "PlamoRoom – プラモの道具と記録を、ひとつの作業部屋に。",
    "title_support": "サポート – PlamoRoom",
    "title_privacy": "プライバシーポリシー – PlamoRoom",
    "nav_home": "ホーム",
    "nav_support": "サポート",
    "nav_privacy": "プライバシーポリシー",
    "hero_title": "プラモの道具と記録を、\nひとつの作業部屋に。",
    "hero_desc": "塗料・工具・消耗品・キットの在庫と、作業ノート・塗装の記録・乾燥タイマーを、大きなカードやイラストの作業部屋でまとめて管理できるiPhone・iPadアプリです。",
    "badge_price": "無料（有料版あり）",
    "badge_noacct": "アカウント登録不要",
    "badge_os": "iOS 17以降・iPad対応",
    "cta_soon": "App Storeで近日公開",
    "cta_live": "App Storeでダウンロード",
    "f1_title": "カードで選ぶデッキルーム",
    "f1_body": "最初に開くのはデッキルーム。大きなカードを回して、積みプラや塗料、作業ノートを選びます。下の列のボタンからも、すぐに開けます。",
    "f2_title": "イラストの作業部屋から開く",
    "f2_body": "設定の「部屋えらび」でイラストの作業部屋にすると、壁の工具や棚、机を押して一覧を開けます。家具の模様替えもできます。",
    "f3_title": "持っているか、すぐ分かる",
    "f3_body": "塗料や工具を1枚ずつ大きなカードで見られます。「持ってる？」で探せば二重買いを防げます。塗料の残りが少なくなると、買い物メモに入ります。",
    "f4_title": "作る時間も、そのまま記録",
    "f4_body": "作業ノート、作業時間、塗装の記録、調色レシピ、乾燥タイマーで、作る流れを写真といっしょに残せます。",
    "spec_os_label": "対応機種",
    "spec_os_val": "iPhone・iPad（iOS 17以降）",
    "spec_price_label": "料金",
    "spec_price_val": "無料で30件まで登録できます。有料版は買い切りのアプリ内課金です（月額なし）。無料版には広告が出ます。",
    "spec_priv_label": "プライバシー",
    "spec_priv_val": "アカウント登録は不要。データは端末と、あなたのiCloudだけに保存されます。",
    "spec_lang_label": "言語",
    "spec_lang_val": "日本語",
    "bottom_title": "プラモ作りを、もっと楽しく。",
    "bottom_desc": "道具の在庫も、作る時間も、ひとつのアプリで。",
    "footer_lang_label": "アプリの言語",
    "footer_lang_val": "日本語",
    "footer_apps": "風雷神のほかのアプリ",
    "footer_copy": "© 2026 Furaijin",
    "legal": "Apple、iPhone、iPadは、米国およびその他の国で登録されたApple Inc.の商標です。",
    "sup_title": "サポート",
    "sup_lead": "ご質問、不具合のご報告、ご意見は、下のフォームからお寄せください。",
    "sup_contact_desc": "お問い合わせはGoogleフォームで受け付けています。入力したメールアドレスにお返事します。",
    "sup_contact_btn": "お問い合わせフォームを開く",
    "sup_contact_soon": "お問い合わせフォームは準備中です",
    "sup_contact_note": "お返事まで2〜3日ほどいただくことがあります。",
    "sup_faq_title": "よくある質問",
    "faq1_q": "無料でどこまで使えますか？",
    "faq1_a": "塗料・消耗品・工具・キットを合わせて30件まで登録できます。作業ノートや塗装の記録などは、この数に入りません。",
    "faq2_q": "有料版では何が変わりますか？",
    "faq2_a": "登録数の上限がなくなり、広告が出なくなります。白い作業部屋と、白い家具・小物も使えます。一度買えばずっと使えます（月額なし）。",
    "faq3_q": "機種変更したら？",
    "faq3_a": "同じApple Accountで、設定の「有料版・購入を復元」から「購入を復元」を押してください。データは、設定の「iCloudで同期」か「バックアップ」で新しい端末へ移せます。",
    "faq4_q": "登録したデータはどこに保存されますか？",
    "faq4_a": "端末の中と、「iCloudで同期」をオンにした場合はあなたのiCloudです。開発者のサーバーには送られません。",
    "sup_os_title": "対応OS",
    "sup_os_body": "iPhone・iPad：iOS 17以降。アプリの表示は日本語です。",
    "pp_title": "プライバシーポリシー",
    "pp_date": "制定日：2026年12月22日",
    "pp_intro": "本ポリシーは、iOSアプリ「PlamoRoom」（以下「本アプリ」）における利用者情報の取り扱いを説明するものです。",
    "pp1_h": "1. 開発者が収集する情報",
    "pp1_p": "本アプリの開発者は、本アプリを通じて氏名・メールアドレス・位置情報・連絡先などの個人情報を収集しません。本アプリはアカウント登録不要です。通信は、広告の表示や購入、iCloudでの同期のときに行われます。",
    "pp2_h": "2. 端末とiCloudに保存される情報",
    "pp2_l1": "登録した塗料・工具・消耗品・キット・買い物メモ・作業ノート・塗装の記録・調色レシピ・写真・設定は、端末の中に保存され、開発者へ送信されません。",
    "pp2_l2": "設定の「iCloudで同期」をオンにした項目は、あなたのApple AccountのiCloud（Appleのサービス）にも保存され、同じApple Accountのほかの端末と同期します。開発者はその内容を見ることができません。同期はいつでもオフにでき、iCloudにある控えを消すこともできます。",
    "pp2_l3": "「バックアップ」で作ったファイルは、あなたが選んだ保存先（「ファイル」アプリやAirDropなど）にだけ保存されます。",
    "pp2_l4": "ホーム画面のウィジェットに出す内容は、端末の中だけで受け渡しします。",
    "pp3_h": "3. カメラ・写真・通知",
    "pp3_l1": "カメラと写真ライブラリは、あなたが写真を撮る・選ぶ・保存するときだけ使います。写真ライブラリへは、あなたが保存を選んだ画像だけを書きこみます。",
    "pp3_l2": "写真の切り抜きや、箱・取扱説明書の文字の読み取りは、端末の中で行い、画像を外部へ送りません。",
    "pp3_l3": "乾燥タイマーなどのお知らせは、端末の中で予約する通知です。通知の内容を外部へ送りません。",
    "pp4_h": "4. 広告（Google AdMob）",
    "pp4_p": "本アプリは Google LLC の広告配信サービス「Google AdMob」を利用し、デッキルームから開いた画面の下の帯（使い始めて4日目から）に広告を表示することがあります。AdMob は広告の配信・効果測定・不正防止のため、次のような情報を収集する場合があります。",
    "pp4_l1": "広告識別子（IDFA。下記の許可がある場合のみ）",
    "pp4_l2": "IPアドレスから推定されるおおよその地域、端末の種類・OSバージョン",
    "pp4_l3": "広告の表示・タップなどの操作情報、診断情報",
    "pp4_p2": "これらの情報は Google のポリシーに従って取り扱われ、開発者が個人を特定できる形で受け取ることはありません。",
    "pp4_link": "Google のパートナー サイトやアプリでのデータ使用",
    "pp5_h": "5. トラッキングの許可（App Tracking Transparency）",
    "pp5_p": "本アプリは、興味に合わせた広告の表示のため、iOSの「トラッキングの許可」を求めることがあります。許可しない場合も本アプリの機能はすべて利用できます。設定は「設定」アプリ ＞ プライバシーとセキュリティ ＞ トラッキング からいつでも変更できます。",
    "pp6_h": "6. EEA・英国・スイスの利用者の同意",
    "pp6_p": "欧州経済領域（EEA）、英国、スイスの利用者には、Google のユーザー メッセージング プラットフォーム（UMP）を通じて、広告のためのデータ利用への同意を確認します。同意の内容は、アプリ内のプライバシー設定からいつでも変更できます。",
    "pp7_h": "7. アプリ内課金",
    "pp7_p": "「有料版」の購入・復元は Apple の App Store を通じて行われます。支払い情報は Apple が処理し、開発者がクレジットカード情報などを受け取ることはありません。購入状況の確認は端末内で行います。",
    "pp8_h": "8. 子どもの利用",
    "pp8_p": "本アプリは13歳未満の子どもから意図的に個人情報を収集しません。",
    "pp9_h": "9. 本ポリシーの変更",
    "pp9_p": "本ポリシーは必要に応じて改定することがあります。改定後の内容は本ページに掲載した時点で有効となります。",
    "pp10_h": "10. お問い合わせ",
    "pp10_p": "本ポリシーに関するお問い合わせは、サポートページのお問い合わせフォームからお寄せください。フォームでは、お問い合わせの種類と内容のほか、任意で機種・iOSのバージョンと返信用のメールアドレスをお送りいただきます。フォームはGoogleのサービス（Googleフォーム）で、送られた内容は返信と不具合の対応にのみ使います。",
    "pp10_link": "サポートページへ"
  },
  "en": {
    "title_home": "PlamoRoom – Your model kits, paints, and build notes in one hobby room.",
    "title_support": "Support – PlamoRoom",
    "title_privacy": "Privacy Policy – PlamoRoom",
    "nav_home": "Home",
    "nav_support": "Support",
    "nav_privacy": "Privacy Policy",
    "hero_title": "Your kits, paints, and build notes\nin one hobby room.",
    "hero_desc": "An iPhone and iPad app for plastic model builders. Keep track of paints, tools, supplies, and kits, along with build notes, painting logs, and a drying timer, on big cards or in an illustrated hobby room.",
    "badge_price": "Free (paid version available)",
    "badge_noacct": "No account required",
    "badge_os": "iOS 17+ / iPad",
    "cta_soon": "Coming soon on the App Store",
    "cta_live": "Download on the App Store",
    "f1_title": "Pick a card in the Deck Room",
    "f1_body": "The app opens in the Deck Room. Spin the big cards to choose your kit backlog, paints, or build notes, or jump straight there from the row of buttons at the bottom.",
    "f2_title": "Open lists from an illustrated hobby room",
    "f2_body": "Switch to the illustrated hobby room in Settings, then tap the tool wall, shelves, or desk to open your lists. You can rearrange the furniture, too.",
    "f3_title": "Know what you already have",
    "f3_body": "Browse paints and tools one big card at a time. Search with \"Do I have it?\" to avoid buying the same thing twice. Paints running low are added to your shopping list.",
    "f4_title": "Record your build as you go",
    "f4_body": "Build notes, work time, painting logs, mixing recipes, and a drying timer keep the whole process together with your photos.",
    "spec_os_label": "Requirements",
    "spec_os_val": "iPhone and iPad (iOS 17 or later)",
    "spec_price_label": "Pricing",
    "spec_price_val": "Free for up to 30 items. The paid version is a one-time in-app purchase (no subscription). The free version shows ads.",
    "spec_priv_label": "Privacy",
    "spec_priv_val": "No account required. Your data stays on your device and in your own iCloud.",
    "spec_lang_label": "Language",
    "spec_lang_val": "The app is in Japanese.",
    "bottom_title": "Make model building more fun.",
    "bottom_desc": "Your supplies and your build time, together in one app.",
    "footer_lang_label": "App language",
    "footer_lang_val": "Japanese",
    "footer_apps": "More apps from Furaijin",
    "footer_copy": "© 2026 Furaijin",
    "legal": "Apple, iPhone and iPad are trademarks of Apple Inc., registered in the U.S. and other countries.",
    "sup_title": "Support",
    "sup_lead": "Questions, bug reports, or feedback? Contact us using the form below.",
    "sup_contact_desc": "Please send your inquiry via our Google Form. We will reply to the email address you enter.",
    "sup_contact_btn": "Open Contact Form",
    "sup_contact_soon": "The contact form is coming soon",
    "sup_contact_note": "Replies may take 2–3 days.",
    "sup_faq_title": "Frequently Asked Questions",
    "faq1_q": "What can I do for free?",
    "faq1_a": "You can register up to 30 paints, supplies, tools, and kits combined. Build notes and painting logs do not count toward this limit.",
    "faq2_q": "What does the paid version add?",
    "faq2_a": "No item limit and no ads. You can also use the white hobby room and white furniture. Buy once, use forever (no subscription).",
    "faq3_q": "I got a new device. What should I do?",
    "faq3_a": "Sign in with the same Apple Account and tap \"Restore Purchase\" in the paid version section of Settings. Move your data with \"Sync with iCloud\" or \"Backup\" in Settings.",
    "faq4_q": "Where is my data stored?",
    "faq4_a": "On your device, and in your own iCloud if you turn on \"Sync with iCloud\". It is never sent to the developer's servers.",
    "sup_os_title": "Supported OS",
    "sup_os_body": "iPhone and iPad: iOS 17 or later. The app is in Japanese.",
    "pp_title": "Privacy Policy",
    "pp_date": "Effective date: December 22, 2026",
    "pp_intro": "This policy explains how the iOS app \"PlamoRoom\" (the \"App\") handles user information.",
    "pp1_h": "1. Information the developer collects",
    "pp1_p": "The developer does not collect, through the App, personal information such as your name, email address, location, or contacts. No account is required. The App connects to the internet only to show ads, process purchases, and sync with iCloud.",
    "pp2_h": "2. Information stored on your device and in iCloud",
    "pp2_l1": "Paints, tools, supplies, kits, shopping lists, build notes, painting logs, mixing recipes, photos, and settings you add are stored on your device and are not sent to the developer.",
    "pp2_l2": "Items for which you turn on \"Sync with iCloud\" are also stored in iCloud (an Apple service) under your Apple Account and synced with your other devices signed in to the same Apple Account. The developer cannot see this content. You can turn off syncing at any time and delete the copy in iCloud.",
    "pp2_l3": "Files created with \"Backup\" are saved only to the location you choose (such as the Files app or AirDrop).",
    "pp2_l4": "Content shown in Home Screen widgets is passed only within your device.",
    "pp3_h": "3. Camera, photos, and notifications",
    "pp3_l1": "The camera and photo library are used only when you take, choose, or save a photo. The App writes to your photo library only the images you choose to save.",
    "pp3_l2": "Cutting out photos and reading text on boxes and instruction sheets happen on your device. Images are not sent outside the device.",
    "pp3_l3": "Reminders such as the drying timer are scheduled on your device. Their content is not sent outside the device.",
    "pp4_h": "4. Advertising (Google AdMob)",
    "pp4_p": "The App uses Google AdMob, an advertising service of Google LLC, and may show ads in a banner at the bottom of screens opened from the Deck Room (starting on the fourth day of use). AdMob may collect the following information to deliver and measure ads and to prevent fraud:",
    "pp4_l1": "Advertising identifier (IDFA, only with your permission below)",
    "pp4_l2": "Approximate location estimated from your IP address, device type, and OS version",
    "pp4_l3": "Ad interactions such as views and taps, and diagnostic information",
    "pp4_p2": "This information is handled under Google's policies, and the developer does not receive it in a form that identifies you.",
    "pp4_link": "How Google uses information from sites or apps that use its services",
    "pp5_h": "5. Tracking permission (App Tracking Transparency)",
    "pp5_p": "The App may ask for iOS tracking permission to show ads based on your interests. All features of the App remain available if you decline. You can change this any time in the Settings app > Privacy & Security > Tracking.",
    "pp6_h": "6. Consent for users in the EEA, UK, and Switzerland",
    "pp6_p": "For users in the European Economic Area, the United Kingdom, and Switzerland, the App asks for consent to the use of data for ads through Google's User Messaging Platform (UMP). You can change your choice at any time from the privacy settings in the App.",
    "pp7_h": "7. In-app purchase",
    "pp7_p": "Purchases and restores of the paid version are handled through Apple's App Store. Payment information is processed by Apple, and the developer never receives credit card details. Purchase status is checked on your device.",
    "pp8_h": "8. Children",
    "pp8_p": "The App does not knowingly collect personal information from children under 13.",
    "pp9_h": "9. Changes to this policy",
    "pp9_p": "We may update this policy as needed. Changes take effect when they are posted on this page.",
    "pp10_h": "10. Contact",
    "pp10_p": "For questions about this policy, please use the contact form on the Support page. The form asks for the type and details of your inquiry and, optionally, your device and iOS version and an email address for our reply. The form is a Google service (Google Forms), and we use what you send only to reply and to fix problems.",
    "pp10_link": "Go to Support"
  }
};

  function detectLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q && SUPPORTED.indexOf(q) !== -1) return q;
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < langs.length; i++) {
      var c = String(langs[i] || "").toLowerCase();
      if (c === "ja" || c.indexOf("ja-") === 0) return "ja";
      if (c === "en" || c.indexOf("en-") === 0) return "en";
    }
    return "en";
  }

  function applyLang(lang) {
    var code = SUPPORTED.indexOf(lang) !== -1 ? lang : "en";
    var dict = T[code];
    document.documentElement.lang = code;
    var path = (window.location.pathname || "").toLowerCase();
    document.title = path.indexOf("support") !== -1 ? dict.title_support : path.indexOf("privacy") !== -1 ? dict.title_privacy : dict.title_home;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) nodes[i].textContent = dict[key];
    }

    var ctas = document.querySelectorAll("[data-cta]");
    for (var j = 0; j < ctas.length; j++) {
      if (SITE_CONFIG.appStoreUrl) {
        var a = document.createElement("a");
        a.className = "btn-primary"; a.href = SITE_CONFIG.appStoreUrl; a.target = "_blank"; a.rel = "noopener noreferrer";
        a.textContent = dict.cta_live;
        ctas[j].replaceWith(a);
      } else {
        ctas[j].textContent = dict.cta_soon;
      }
    }

    var contacts = document.querySelectorAll("[data-contact-link]");
    for (var k = 0; k < contacts.length; k++) {
      if (SITE_CONFIG.contactFormUrl) {
        contacts[k].setAttribute("href", SITE_CONFIG.contactFormUrl);
      } else {
        contacts[k].removeAttribute("href");
        contacts[k].setAttribute("aria-disabled", "true");
        contacts[k].textContent = dict.sup_contact_soon;
      }
    }

    var select = document.getElementById("langSelect");
    if (select && select.value !== code) select.value = code;
  }

  function init() {
    applyLang(detectLang());
    var select = document.getElementById("langSelect");
    if (select) {
      select.addEventListener("change", function () {
        try { localStorage.setItem(STORAGE_KEY, select.value); } catch (e) {}
        applyLang(select.value);
      });
    }
    var toggle = document.getElementById("menuToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", function () {
        var isOpen = mobileNav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
