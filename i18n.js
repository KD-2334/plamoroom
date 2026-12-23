/* PlamoRoom — 日本語・英語の切り替え（Cookieなし、localStorageだけ）。Takt Time Count のページと同じ作り */
(function () {
  var SITE_CONFIG = {
  "appStoreUrl": "https://apps.apple.com/app/id6850513562",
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
    "hero_title": "プラモの​道具と​記録を、​\nひとつの​作業部屋に。",
    "hero_desc": "塗料・​工具・​消耗品・​キットの​在庫と、​作業ノート・​塗装の​記録・​乾燥タイマーを、​大きな​カードや​イラストの​作業部屋でまとめて​管理できる​iPhone・​iPadアプリです。",
    "badge_price": "無料（有料版あり）",
    "badge_noacct": "アカウント登録不要",
    "badge_os": "iOS 17以降・​iPad対応",
    "cta_soon": "App Storeで​近日公開",
    "cta_live": "App Storeからダウンロード",
    "qr_label": "iPhoneで読み取る",
    "qr_alt": "PlamoRoomのApp StoreページのQRコード",
    "f1_title": "カードで​選ぶ​デッキルーム",
    "f1_body": "最初に​開くのは​デッキルーム。​大きな​カードを​回して、​積みプラや​塗料、​作業ノートを​選びます。​下の​列の​ボタンからも、​すぐに​開けます。",
    "f2_title": "イラストの​作業部屋から​開く",
    "f2_body": "設定の​「部屋えらび」で​イラストの​作業部屋にすると、​壁の​工具や​棚、​机を​押して​一覧を​開けます。​家具の​模様替えもできます。",
    "f3_title": "持っているか、​すぐ​分かる",
    "f3_body": "塗料や​工具を​1枚ずつ​大きな​カードで​見られます。​「持ってる？」で​探せば​二重買いを​防げます。​塗料の​残りが​少なくなると、​買い物メモに​入ります。",
    "f4_title": "作る​時間も、​そのまま​記録",
    "f4_body": "作業ノート、​作業時間、​塗装の​記録、​調色レシピ、​乾燥タイマーで、​作る​流れを​写真といっしょに​残せます。",
    "spec_os_label": "対応機種",
    "spec_os_val": "iPhone・​iPad（iOS 17以降）",
    "spec_price_label": "料金",
    "spec_price_val": "無料で​30件まで​登録できます。​有料版は​買い切りの​アプリ内課金です​（月額なし）。​無料版には​広告が​出ます。",
    "spec_priv_label": "プライバシー",
    "spec_priv_val": "アカウント登録は​不要。​データは​端末と、​あなたの​iCloudだけに​保存されます。",
    "spec_lang_label": "言語",
    "spec_lang_val": "日本語",
    "bottom_title": "プラモ作りを、​もっと​楽しく。",
    "bottom_desc": "道具の​在庫も、​作る​時間も、​ひとつの​アプリで。",
    "footer_lang_label": "アプリの​言語",
    "footer_lang_val": "日本語",
    "footer_apps": "風雷神のほかの​アプリ",
    "footer_copy": "© 2026 Furaijin",
    "legal": "Apple、​iPhone、​iPadは、​米国およびその​他の​国で​登録された​Apple Inc.の​商標です。",
    "sup_title": "サポート",
    "sup_lead": "ご​質問、​不具合のご​報告、​ご​意見は、​下の​フォームから​お寄せください。",
    "sup_contact_desc": "お問い合わせは​Googleフォームで​受け付けています。​入力した​メールアドレスに​お返事します。",
    "sup_contact_btn": "お問い合わせ​フォームを​開く",
    "sup_contact_soon": "お問い合わせ​フォームは​準備中です",
    "sup_contact_note": "お返事まで​2〜3日ほどいただくことがあります。",
    "sup_faq_title": "よくある​質問",
    "faq1_q": "無料でどこまで​使えますか？",
    "faq1_a": "塗料・​消耗品・​工具・​キットを​合わせて​30件まで​登録できます。​作業ノートや​塗装の​記録などは、​この​数に​入りません。",
    "faq2_q": "有料版では​何が​変わりますか？",
    "faq2_a": "登録数の​上限がなくなり、​広告が​出なくなります。​白い​作業部屋と、​白い​家具・​小物も​使えます。​一度買えばずっと​使えます​（月額なし）。",
    "faq3_q": "機種変更したら？",
    "faq3_a": "同じ​Apple Accountで、​設定の​「有料版・​購入を​復元」から​「購入を​復元」を​押してください。​データは、​設定の​「iCloudで​同期」か​「バックアップ」で​新しい​端末へ​移せます。",
    "faq4_q": "登録した​データはどこに​保存されますか？",
    "faq4_a": "端末の​中と、​「iCloudで​同期」を​オンにした​場合はあなたの​iCloudです。​開発者の​サーバーには​送られません。",
    "sup_os_title": "対応OS",
    "sup_os_body": "iPhone・​iPad：​iOS 17以降。​アプリの​表示は​日本語です。",
    "pp_title": "プライバシーポリシー",
    "pp_date": "制定日：​2026年12月22日",
    "pp_intro": "本ポリシーは、​iOSアプリ「PlamoRoom」​（以下「本アプリ」）における​利用者情報の​取り扱いを​説明するものです。",
    "pp1_h": "1. 開発者が​収集する​情報",
    "pp1_p": "本アプリの​開発者は、​本アプリを​通じて​氏名・​メールアドレス・​位置情報・​連絡先などの​個人情報を​収集しません。​本アプリは​アカウント登録不要です。​通信は、​広告の​表示や​購入、​iCloudでの​同期のときに​行われます。",
    "pp2_h": "2. 端末と​iCloudに​保存される​情報",
    "pp2_l1": "登録した​塗料・​工具・​消耗品・​キット・​買い物メモ・​作業ノート・​塗装の​記録・​調色レシピ・​写真・​設定は、​端末の​中に​保存され、​開発者へ​送信されません。",
    "pp2_l2": "設定の​「iCloudで​同期」を​オンにした​項目は、​あなたの​Apple Accountの​iCloud（Appleの​サービス）にも​保存され、​同じ​Apple Accountのほかの​端末と​同期します。​開発者はその​内容を​見ることができません。​同期はいつでも​オフにでき、​iCloudにある​控えを​消すこともできます。",
    "pp2_l3": "「バックアップ」で​作った​ファイルは、​あなたが​選んだ​保存先（「ファイル」​アプリや​AirDropなど）にだけ​保存されます。",
    "pp2_l4": "ホーム画面の​ウィジェットに​出す​内容は、​端末の​中だけで​受け渡しします。",
    "pp3_h": "3. カメラ・​写真・​通知",
    "pp3_l1": "カメラと​写真ライブラリは、​あなたが​写真を​撮る・​選ぶ・​保存するときだけ​使います。​写真ライブラリへは、​あなたが​保存を​選んだ​画像だけを​書きこみます。",
    "pp3_l2": "写真の​切り抜きや、​箱・​取扱説明書の​文字の​読み取りは、​端末の​中で​行い、​画像を​外部へ​送りません。",
    "pp3_l3": "乾燥タイマーなどの​お知らせは、​端末の​中で​予約する​通知です。​通知の​内容を​外部へ​送りません。",
    "pp4_h": "4. 広告（Google AdMob）",
    "pp4_p": "本アプリは Google LLC の​広告配信サービス「Google AdMob」を​利用し、​デッキルームから​開いた​画面の​下の​帯（使い始めて​4日目から）に​広告を​表示することがあります。​AdMob は​広告の​配信・​効果測定・​不正防止のため、​次のような​情報を​収集する​場合があります。",
    "pp4_l1": "広告識別子（IDFA。​下記の​許可がある​場合のみ）",
    "pp4_l2": "IPアドレスから​推定されるおおよその​地域、​端末の​種類・​OSバージョン",
    "pp4_l3": "広告の​表示・​タップなどの​操作情報、​診断情報",
    "pp4_p2": "これらの​情報は Google の​ポリシーに​従って​取り扱われ、​開発者が​個人を​特定できる​形で​受け取ることはありません。",
    "pp4_link": "Google の​パートナー サイトや​アプリでの​データ使用",
    "pp5_h": "5. トラッキングの​許可（App Tracking Transparency）",
    "pp5_p": "本アプリは、​興味に​合わせた​広告の​表示のため、​iOSの​「トラッキングの​許可」を​求めることがあります。​許可しない​場合も​本アプリの​機能はすべて​利用できます。​設定は​「設定」​アプリ ＞ プライバシーと​セキュリティ ＞ トラッキング からいつでも​変更できます。",
    "pp6_h": "6. EEA・​英国・​スイスの​利用者の​同意",
    "pp6_p": "欧州経済領域（EEA）、​英国、​スイスの​利用者には、​Google の​ユーザー メッセージング プラットフォーム（UMP）を​通じて、​広告のための​データ利用への​同意を​確認します。​同意の​内容は、​アプリ内の​プライバシー設定からいつでも​変更できます。",
    "pp7_h": "7. アプリ内課金",
    "pp7_p": "「有料版」の​購入・​復元は Apple の App Store を​通じて​行われます。​支払い​情報は Apple が​処理し、​開発者が​クレジットカード情報などを​受け取ることはありません。​購入状況の​確認は​端末内で​行います。",
    "ppA_h": "8. 他社の​サービスでの​保護",
    "ppA_p": "本アプリが​使う​他社の​サービスは、​広告の Google AdMob、​お問い合わせの Googleフォーム、​iCloud・​App Store などの Apple の​サービスです。​これらの​会社は、​それぞれの​プライバシーポリシーに​従い、​本ポリシーと​同等以上の​保護のもとで​情報を​取り扱います。​開発者は、​これ​以外の​会社へ​利用者の​情報を​渡しません。",
    "ppB_h": "9. 情報を​残す​期間と​消し方",
    "ppB_l1": "端末に​保存した​情報は、​あなたが​消すまで​残ります。​一覧で​削除した​物は​ゴミ箱に​入り、​30日たつと​自動で​消えます。​ゴミ箱からすぐに​消すこともできます。",
    "ppB_l2": "本アプリを​削除すると、​端末の​中の​情報はすべて​消えます。",
    "ppB_l3": "iCloudの​控えは、​設定の​「iCloudで​同期」から​消せます。​「設定」​アプリで​Apple Accountの​「iCloud」から​消すこともできます。",
    "ppB_l4": "「バックアップ」で​作った​ファイルは、​保存した​場所で、​あなたが​消してください。",
    "ppC_h": "10. 同意の​取り消しと、​削除のご​依頼",
    "ppC_l1": "トラッキングの​許可は​「設定」​アプリで、​広告のための​同意は​アプリ内の​プライバシー設定で、​いつでも​取り消せます。",
    "ppC_l2": "お問い合わせで​受け取った​内容は、​返信と​不具合の​対応が​終わるまで​残し、​そのあと​消します。​すぐに​消してほしいときは、​お問い合わせ​フォームで​お知らせください。​確かめたうえで​消します。",
    "pp8_h": "11. 子どもの​利用",
    "pp8_p": "本アプリは​13歳未満の​子どもから​意図的に​個人情報を​収集しません。",
    "pp9_h": "12. 本ポリシーの​変更",
    "pp9_p": "本ポリシーは​必要に​応じて​改定することがあります。​改定後の​内容は​本ページに​掲載した​時点で​有効となります。",
    "pp10_h": "13. お問い合わせ",
    "pp10_p": "本ポリシーに​関する​お問い合わせは、​サポートページの​お問い合わせ​フォームから​お寄せください。​フォームでは、​お問い合わせの​種類と​内容のほか、​任意で​機種・​iOSの​バージョンと​返信用の​メールアドレスを​お送りいただきます。​フォームは​Googleの​サービス（Googleフォーム）で、​送られた​内容は​返信と​不具合の​対応にのみ​使います。",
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
    "qr_label": "Scan with iPhone",
    "qr_alt": "QR code for PlamoRoom on the App Store",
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
    "ppA_h": "8. Protection by other companies",
    "ppA_p": "The other companies whose services the App uses are Google (AdMob for ads, and Google Forms for inquiries) and Apple (iCloud, the App Store, and other services). These companies handle information under their own privacy policies, with protection equal to or greater than this policy. The developer does not give your information to any other company.",
    "ppB_h": "9. How long information is kept and how to delete it",
    "ppB_l1": "Information saved on your device stays until you delete it. Items you delete go to the Trash and are removed automatically after 30 days. You can also empty them from the Trash right away.",
    "ppB_l2": "Deleting the App removes all of its information from your device.",
    "ppB_l3": "You can delete the iCloud copy from \"Sync with iCloud\" in the App's Settings, or from iCloud under your Apple Account in the Settings app.",
    "ppB_l4": "Please delete files made with \"Backup\" from wherever you saved them.",
    "ppC_h": "10. Withdrawing consent and asking us to delete information",
    "ppC_l1": "You can withdraw tracking permission in the Settings app, and consent for ads in the privacy settings in the App, at any time.",
    "ppC_l2": "We keep what you send through the contact form only until we have replied and fixed the problem, and then delete it. If you would like it deleted sooner, let us know through the contact form, and we will delete it after confirming the request.",
    "pp8_h": "11. Children",
    "pp8_p": "The App does not knowingly collect personal information from children under 13.",
    "pp9_h": "12. Changes to this policy",
    "pp9_p": "We may update this policy as needed. Changes take effect when they are posted on this page.",
    "pp10_h": "13. Contact",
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

    /* App Storeの公式バッジとQRコードも言語に合わせる */
    var badges = document.querySelectorAll("[data-appstore-badge]");
    for (var b = 0; b < badges.length; b++) {
      badges[b].setAttribute("src", "appstore-badge-" + code + ".svg");
      badges[b].setAttribute("alt", dict.cta_live);
    }
    var qrs = document.querySelectorAll("[data-qr]");
    for (var q = 0; q < qrs.length; q++) qrs[q].setAttribute("alt", dict.qr_alt);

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
