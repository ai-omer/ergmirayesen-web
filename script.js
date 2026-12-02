/* ==========================================================================
   Ergoterapist Miray Esen — Ortak JavaScript
   - Mobil menü & sayfa temasına uyumlu aktif sayfa vurgusu
   - Adım Adım İnteraktif Ebeveyn Rehberi (Ferah Mint / Zümrüt #2A8565 Teması)
   - SSS Akordeonu
   - Akıllı WhatsApp Randevu Formu
   - Scroll Reveal & Görsel Yedek Koruması
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '905423278878';

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Copyright Year
    document.querySelectorAll('.current-year').forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });

    /* ----------------------------------------------------------------------
       2. STICKY NAVBAR & ACTIVE PAGE HIGHLIGHT
    ---------------------------------------------------------------------- */
    const header = document.getElementById('siteHeader');
    function updateHeaderOnScroll() {
      if (!header) return;
      if (window.scrollY > 18) {
        header.classList.add('border-slate-200/80', 'shadow-soft', 'bg-white/95');
        header.classList.remove('border-transparent', 'bg-white/85');
      } else {
        header.classList.remove('border-slate-200/80', 'shadow-soft', 'bg-white/95');
        header.classList.add('border-transparent', 'bg-white/85');
      }
    }
    window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    updateHeaderOnScroll();

    const bodyPage = document.body.dataset.page;
    const rawFile = window.location.pathname.split('/').pop() || 'index.html';
    const currentFile = rawFile === '' ? 'index.html' : rawFile.toLowerCase();

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
      const linkPage = link.dataset.nav;
      const href = (link.getAttribute('href') || '').toLowerCase();
      if ((bodyPage && linkPage === bodyPage) || href === currentFile) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });

    /* ----------------------------------------------------------------------
       3. MOBILE MENU TOGGLE
    ---------------------------------------------------------------------- */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIconOpen = document.getElementById('menuIconOpen');
    const menuIconClose = document.getElementById('menuIconClose');

    function setMobileMenu(open) {
      if (!mobileMenu || !mobileMenuBtn) return;
      mobileMenu.classList.toggle('hidden', !open);
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      if (menuIconOpen) menuIconOpen.classList.toggle('hidden', open);
      if (menuIconClose) menuIconClose.classList.toggle('hidden', !open);
    }

    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
      });
    }

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenuBtn && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        mobileMenuBtn.focus();
      }
    });

    /* ----------------------------------------------------------------------
       4. GRACEFUL IMAGE FALLBACK FOR miray-esen.jpg
    ---------------------------------------------------------------------- */
    document.querySelectorAll('img[data-fallback-target]').forEach((img) => {
      const targetId = img.getAttribute('data-fallback-target');
      const fallbackEl = document.getElementById(targetId);
      if (!fallbackEl) return;

      const showFallback = () => {
        img.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
        refreshIcons();
      };

      img.addEventListener('error', showFallback);
      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      }
    });

    /* ----------------------------------------------------------------------
       5. 6 AŞAMALI GELİŞİM & GÖZLEM PUSULASI (ZÜMRÜT MİNT #2A8565 TEMASI)
    ---------------------------------------------------------------------- */
    const wizardRoot = document.getElementById('quizWizardStage');
    const topicTabs = document.querySelectorAll('.wizard-topic-tab');
    const ageButtons = document.querySelectorAll('.wizard-age-btn');
    const ageCompassTriggers = document.querySelectorAll('.age-compass-trigger');

    if (wizardRoot && topicTabs.length > 0) {
      const AGE_GROUPS = {
        '0-3': { short: '0–3 Yaş', label: '0–3 Yaş (Erken Çocukluk)' },
        '3-6': { short: '3–6 Yaş', label: '3–6 Yaş (Okul Öncesi)' },
        '6+': { short: '6+ Yaş', label: '6+ Yaş (Okul Çağı)' },
      };

      const QUIZ_DATA = {
        beslenme: {
          label: 'Beslenme & Yemek Seçiciliği',
          therapyName: 'Beslenme Terapisi',
          badgeBg: 'bg-[#E2F5EC] text-[#1F6B50] border-[#2A8565]/25',
          barGradient: 'from-[#2A8565] to-[#4DB891]',
          homeTips: [
            'Yeni bir yiyeceği yemesi için ısrar etmeden, sadece tabağının kenarında tanımasına, eline alıp koklamasına veya çatalla dokunmasına izin verin.',
            'Haftada bir kez birlikte eğlenceli bir "mutfak keşif oyunu" yapın; meyve-sebzelerle tabakta gülen yüz veya gökkuşağı oluşturup yemekten bağımsız temas kurmasını destekleyin.',
          ],
          questions: [
            {
              text: 'Çocuğunuz tabağında yeni bir yemek gördüğünde dokunmaktan veya tatmaktan hemen kaçınıyor mu?',
              shortLabel: 'Yeni yiyeceklere dokunmaktan veya tatmaktan kaçınma',
              example: 'Örneğin tabağına konan küçük bir sebze ya da yeni meyve yüzünden tüm yemeği reddetmesi.',
            },
            {
              text: 'Günlük beslenmesi yalnızca 4–10 çeşit belirli doku, renk veya markadaki yiyecekle mi sınırlı?',
              shortLabel: 'Sadece 4–10 çeşit kısıtlı gıdayla beslenme',
              example: 'Örneğin sadece çıtır/kuru gıdalar, püreler ya da tek tip makarna/ekmek kabul etmesi.',
            },
            {
              text: 'Pütürlü, karışık veya farklı kıvamdaki yiyeceklerde kolayca öğürme ya da ağızda biriktirme yaşıyor mu?',
              shortLabel: 'Pütürlü gıdalarda öğürme veya ağızda biriktirme',
              example: 'Örneğin taneli çorba veya yumuşak meyvelerde öğürmesi, yiyeceği uzun süre yanağında bekletmesi.',
            },
            {
              text: 'Yemek saatleri evinizde ağlama, masadan kaçma veya yoğun bir gerginliğe dönüşüyor mu?',
              shortLabel: 'Yemek saatlerinde ağlama ve sofra gerginliği',
              example: 'Örneğin sofraya çağırdığınızda huzursuzlanması ya da sadece ekran karşısında lokma alabilmesi.',
            },
            {
              text: 'Yiyeceklerin birbirine değmesinden, eline veya ağzına sos/yemek bulaşmasından aşırı rahatsız oluyor mu?',
              shortLabel: 'Yiyeceklerin birbirine değmesine veya bulaşmasına hassasiyet',
              example: 'Örneğin tabakta pilavla yemeğin birbirine temas etmesine tepki göstermesi ya da elini hemen sildirmesi.',
            },
            {
              text: 'Çiğneme konusunda çabuk yorulma, sert gıdaları tükürme veya kaşık/çatal kullanmaktan kaçınma gözlemliyor musunuz?',
              shortLabel: 'Çiğneme zorluğu veya bağımsız yemek yeme güçlüğü',
              example: 'Örneğin et/elma gibi çiğneme gerektiren gıdaları ağızdan çıkarması ya da kendi yemeğini yemek istememesi.',
            },
          ],
        },
        duyu: {
          label: 'Duyu Bütünleme & Hassasiyet',
          therapyName: 'Duyu Bütünleme Terapisi',
          badgeBg: 'bg-[#E2F5EC] text-[#1F6B50] border-[#2A8565]/25',
          barGradient: 'from-[#2A8565] to-[#4DB891]',
          homeTips: [
            'Kıyafet, banyo veya saç tarama öncesi çocuğunuza 2 dakikalık derin basınçlı "sandviç/yastık sarılması" oyunu oynatmak dokunsal sistemini sakinleştirmeye yardımcı olur.',
            'Kalabalık veya gürültülü ortamlara girmeden önce nereye gideceğinizi kısaca anlatın ve bunaldığında kısa bir sakinleşme molası vereceğiniz güvenli bir rutin oluşturun.',
          ],
          questions: [
            {
              text: 'Kıyafet etiketlerinden, çorap dikişinden, saç taramaktan veya tırnak kesmekten aşırı rahatsız oluyor mu?',
              shortLabel: 'Kıyafet etiketi, çorap dikişi veya bakım rutinlerinde dokunsal hassasiyet',
              example: 'Örneğin bazı kıyafetleri kesinlikle giymek istememesi ya da saç yıkanırken yoğun tepki vermesi.',
            },
            {
              text: 'Elektrik süpürgesi, el kurutma makinesi, blender veya kalabalık ortamlardaki seslerden kulaklarını kapatıp kaçınıyor mu?',
              shortLabel: 'Günlük yüksek seslere ve gürültüye aşırı hassasiyet',
              example: 'Örneğin ani seslerde irkilmesi, ağlaması ya da AVM/doğum günü gibi ortamlarda çabuk bunalması.',
            },
            {
              text: 'Salıncak, kaydırak gibi hareketli oyunlardan çok korkuyor veya tam tersi hiç durmadan dönüp zıplamak mı istiyor?',
              shortLabel: 'Hareket/yükseklik korkusu veya aşırı sallanma-zıplama arayışı',
              example: 'Örneğin ayaklarının yerden kesilmesinden çekinmesi ya da başı dönmeden uzun süre kendi etrafında dönmesi.',
            },
            {
              text: 'Gün içinde sık sık eşyalara çarpma, kolay düşme veya denge kurmakta zorlanma fark ediyor musunuz?',
              shortLabel: 'Sık düşme, sakarlık ve denge-koordinasyon güçlüğü',
              example: 'Örneğin merdiven inip çıkarken, top yakalarken ya da engellerin üzerinden atlarken zorlanması.',
            },
            {
              text: 'Oyun hamuru, parmak boyası, kum veya çim gibi farklı dokulara dokunmaktan yoğun biçimde kaçınıyor mu?',
              shortLabel: 'Oyun hamuru, kum veya boya gibi dokulara dokunmaktan kaçınma',
              example: 'Örneğin plajda kuma basmak istememesi ya da elleri azıcık kirlendiğinde hemen yıkamak istemesi.',
            },
            {
              text: 'Gün içinde çabuk uyarılıp sakinleşmekte, uykuya geçmekte veya bir etkinlikten diğerine geçişte zorlanıyor mu?',
              shortLabel: 'Duyusal aşırı yüklenme ve sakinleşme/geçiş güçlüğü',
              example: 'Örneğin oyun bitiminde veya ortam değişikliğinde uzun süren huzursuzluk ve ağlama yaşaması.',
            },
          ],
        },
        dehb: {
          label: 'Dikkat & Hareket (DEHB)',
          therapyName: 'DEHB Ergoterapi Desteği',
          badgeBg: 'bg-[#E2F5EC] text-[#1F6B50] border-[#2A8565]/25',
          barGradient: 'from-[#2A8565] to-[#4DB891]',
          homeTips: [
            'Masa başı etkinlik veya ödev öncesinde 3–5 dakikalık "duvar itme, hayvan yürüyüşü veya yastık taşıma" gibi ağır iş oyunları yaptırmak bedenin odaklanmasını belirgin şekilde kolaylaştırır.',
            'Uzun talimatlar yerine yönergeleri tek seferde 1–2 net adıma bölün ve görsel bir zamanlayıcı (kum saati gibi) ile kısa mola araları belirleyin.',
          ],
          questions: [
            {
              text: 'Sürekli hareket halinde olup koltuk tepelerinde zıplama veya masa başında 5 dakika oturamama gözlemliyor musunuz?',
              shortLabel: 'Sürekli hareket halinde olma ve masa başında oturmada zorlanma',
              example: 'Örneğin yemek yerken, boyama yaparken veya ders çalışırken sürekli ayağa kalkıp kıpırdanması.',
            },
            {
              text: 'Severek başladığı bir oyunu, yapbozu veya etkinliği dikkati dağılarak çabucak yarım bırakıyor mu?',
              shortLabel: 'Başladığı oyun veya görevi sürdürememe',
              example: 'Örneğin odadaki ufak bir sese dikkatini kaptırıp elindeki oyuncaktan hızla başka bir şeye geçmesi.',
            },
            {
              text: 'İki-üç adımlı günlük yönergeleri takip etmekte veya eşyalarını düzenli tutmakta zorlanıyor mu?',
              shortLabel: 'Çok adımlı yönergeleri takip ve planlama güçlüğü',
              example: 'Örneğin "oyuncakları topla, ellerini yıka, gel" dediğinizde ilk adımdan sonra unutması.',
            },
            {
              text: 'Oyunlarda sırasını beklemekte zorlanıyor, söz kesiyor veya düşünmeden dürtüsel tepkiler veriyor mu?',
              shortLabel: 'Sıra bekleyememe ve dürtüsel tepkiler',
              example: 'Örneğin arkadaş oyunlarında sabırsızlanması, tehlikeyi hesaplamadan atlaması veya ani öfkelenmesi.',
            },
            {
              text: 'Günlük rutinlerde (hazırlanma, ödev, uyku) zamanı yönetmekte ve bir işten diğerine geçmekte zorlanıyor mu?',
              shortLabel: 'Rutin geçişlerinde ve zaman yönetiminde zorlanma',
              example: 'Örneğin okula hazırlanırken veya ekran/oyun süresini bitirirken sık sık hatırlatmaya ihtiyaç duyması.',
            },
            {
              text: 'Enerjisi çok yüksek olmasına rağmen detay gerektiren işlerde çabuk sıkılıp hayal kırıklığı yaşıyor mu?',
              shortLabel: 'Detay gerektiren işlerde çabuk sıkılma ve duygusal dalgalanma',
              example: 'Örneğin yapboz veya ödevde küçük bir zorlukla karşılaşınca hemen bırakmak istemesi.',
            },
          ],
        },
        ogrenme: {
          label: 'Öğrenme & İletişim (Disleksi & Otizm)',
          therapyName: 'Öğrenme & İletişim Ergoterapisi',
          badgeBg: 'bg-[#E2F5EC] text-[#1F6B50] border-[#2A8565]/25',
          barGradient: 'from-[#2A8565] to-[#4DB891]',
          homeTips: [
            'Harf veya çizgi çalışmalarını sadece kâğıt-kalemle değil; oyun hamuruyla harf şekillendirme, tepside tuz/kum üzerine parmakla çizme gibi dokunsal oyunlara dönüştürün.',
            'Karşılıklı iletişim ve oyun kurmayı güçlendirmek için günde 15 dakika çocuğunuzun liderlik ettiği oyuna göz hizasında katılıp onun yaptıklarını keyifle taklit edin.',
          ],
          questions: [
            {
              text: 'Harfleri, sayıları veya sağ-sol gibi yön kavramlarını sık sık karıştırıyor mu?',
              shortLabel: 'Harf/sayı karıştırma ve yön algısı güçlüğü',
              example: 'Örneğin b-d, p-q gibi benzer harfleri ters yazması ya da okurken satır atlaması.',
            },
            {
              text: 'Kalem tutarken, boyama yaparken veya makas kullanırken çabuk yorulup ödevlerden kaçıyor mu?',
              shortLabel: 'Kalem tutma, ince motor yorgunluk ve ödevlerden kaçınma',
              example: 'Örneğin kalemi çok sıkı ya da gevşek tutması, yazı yazarken elinin hemen ağrıdığını söylemesi.',
            },
            {
              text: 'Adına seslendiğinizde bazen tepki vermeme veya göz teması kurmakta zorlanma gözlemliyor musunuz?',
              shortLabel: 'Adına tepki verme ve göz temasında destek ihtiyacı',
              example: 'Örneğin oyuna daldığında ya da konuşurken göz teması süresinin kısa kalması.',
            },
            {
              text: 'Akranlarıyla karşılıklı oyun başlatmakta, paylaşmakta veya sosyal ipuçlarını anlamakta zorlanıyor mu?',
              shortLabel: 'Akranlarla ortak oyun ve sosyal iletişim güçlüğü',
              example: 'Örneğin parkta diğer çocukların yanında tek başına oynamayı tercih etmesi veya oyuna katılamaması.',
            },
            {
              text: 'Tahtadan/örnekten şekil kopyalama, görsel eşleştirme veya sıraya dizme oyunlarında zorlanıyor mu?',
              shortLabel: 'Görsel algı, kopyalama ve sıralama becerilerinde zorlanma',
              example: 'Örneğin baktığı basit bir şekli deftere aktarırken ya da yapboz parçalarını birleştirirken zorlanması.',
            },
            {
              text: 'Günlük rutin değişikliklerine yoğun tepki verme veya belirli oyuncak/rutinlere aşırı bağlılık gösteriyor mu?',
              shortLabel: 'Rutin değişikliklerine hassasiyet ve esneklik güçlüğü',
              example: 'Örneğin eve her zamanki yoldan farklı bir sokaktan gidildiğinde ya da oyun düzeni değiştiğinde huzursuzlanması.',
            },
          ],
        },
        genel: {
          label: 'Hiç Fikrim Yok / Genel Kontrol',
          therapyName: 'Kapsamlı Ergoterapi Ön Değerlendirmesi',
          badgeBg: 'bg-[#FEF5DD] text-[#B9800E] border-[#F4B942]/50',
          barGradient: 'from-[#2A8565] to-[#F4B942]',
          homeTips: [
            'Bir hafta boyunca çocuğunuzun gün içinde en çok hangi anlarda zorlandığını (sofra, giyinme, park veya masa başı) telefonunuza kısa notlar halinde yazın; bu küçük günlük resmi çok netleştirir.',
            'Zorlandığı bir beceriyi öğretirken sonucu değil çabasını övün ve günde 10 dakikalık tamamen ekransız, çocuğun seçtiği bir serbest oyun zamanı ayırın.',
          ],
          questions: [
            {
              text: 'Yemek seçiciliği, yeni tatları reddetme veya yemek saatlerinde huzursuzluk yaşıyor musunuz?',
              shortLabel: 'Yemek seçiciliği ve yeni tatlara direnç',
              example: 'Örneğin sadece çok sınırlı yiyecekleri yemesi ya da farklı dokularda öğürmesi.',
              domain: 'Beslenme Terapisi',
            },
            {
              text: 'Kıyafet etiketi, saç tarama, banyo veya elektrik süpürgesi gibi seslere karşı aşırı hassasiyeti var mı?',
              shortLabel: 'Dokunsal veya işitsel (ses) hassasiyetler',
              example: 'Örneğin çorap dikişinden rahatsız olması, gürültüde kulaklarını kapatması veya kalabalıkta bunalması.',
              domain: 'Duyu Bütünleme Terapisi',
            },
            {
              text: 'Sık düşme, denge kaybı, salıncaktan korkma veya tam tersi hiç durmadan dönüp zıplama hali gözlemliyor musunuz?',
              shortLabel: 'Denge, koordinasyon veya yoğun hareket ihtiyacı',
              example: 'Örneğin park oyunlarından çekinmesi ya da koltuk tepelerinde sürekli hareket arayışında olması.',
              domain: 'Duyu Bütünleme Terapisi',
            },
            {
              text: 'Masa başında odaklanmakta, başladığı oyunu bitirmekte veya yönergeleri takip etmekte zorlanıyor mu?',
              shortLabel: 'Dikkat sürdürme, odaklanma ve yönerge takibi güçlüğü',
              example: 'Örneğin 5 dakika sakin kalamaması, sıra bekleyememesi veya başladığı etkinliği hızla yarım bırakması.',
              domain: 'DEHB Ergoterapi Desteği',
            },
            {
              text: 'Adına seslenildiğinde tepki vermeme, göz teması kurma veya akranlarıyla ortak oyun başlatmada zorluk fark ediyor musunuz?',
              shortLabel: 'Göz teması, iletişim ve akranlarla ortak oyun güçlüğü',
              example: 'Örneğin diğer çocuklarla karşılıklı oyun kurmakta çekinmesi veya tek başına tekrarlayıcı oyunları seçmesi.',
              domain: 'Otizm & İletişim Desteği',
            },
            {
              text: 'Yaşıtlarına göre düğme ilikleme, ayakkabı giyme, kaşık/kalem tutma veya harf-sayı öğrenmede zorlanıyor mu?',
              shortLabel: 'Öz bakım, ince motor (kalem/kaşık) veya öğrenme zorluğu',
              example: 'Örneğin kendi başına giyinirken, makas/kalem kullanırken ya da harfleri ayırt ederken çabuk yorulması.',
              domain: 'Günlük Yaşam & Öğrenme Becerileri',
            },
          ],
        },
      };

      const ANSWER_OPTIONS = [
        {
          value: 'yes',
          label: 'Evet, sık sık',
          icon: 'check-circle-2',
          style: 'border-[#2A8565]/30 bg-[#EFFAF5] hover:bg-[#2A8565] hover:text-white hover:border-[#2A8565] text-[#194A39]',
          selectedStyle: 'bg-[#2A8565] text-white border-[#2A8565] shadow-lg shadow-[#2A8565]/25',
          iconClass: 'text-[#2A8565] group-hover:text-white',
        },
        {
          value: 'sometimes',
          label: 'Bazen gözlemliyorum',
          icon: 'clock',
          style: 'border-[#F4B942]/70 bg-[#FEF7E2] hover:bg-[#F4B942] hover:text-[#1B382E] hover:border-[#F4B942] text-[#1B382E]',
          selectedStyle: 'bg-[#F4B942] text-[#1B382E] border-[#F4B942] shadow-soft',
          iconClass: 'text-[#B9800E] group-hover:text-[#1B382E]',
        },
        {
          value: 'no',
          label: 'Hayır, olmuyor',
          icon: 'minus-circle',
          style: 'border-[#2A8565]/15 bg-white hover:bg-[#E2F5EC]/60 hover:border-[#2A8565]/35 text-[#4D6B60]',
          selectedStyle: 'bg-[#194A39] text-white border-[#194A39]',
          iconClass: 'text-[#769388] group-hover:text-[#194A39]',
        },
      ];

      let currentAge = '3-6';
      let currentTopic = 'beslenme';
      let currentStep = 0;
      let answers = Array(6).fill(null);

      function updateAgeButtonsUI() {
        ageButtons.forEach((btn) => {
          const isSelected = btn.dataset.age === currentAge;
          btn.setAttribute('aria-pressed', String(isSelected));
          btn.className = `wizard-age-btn group flex items-center justify-center gap-3 px-5 py-3.5 rounded-2xl border-2 text-left transition-all duration-200 ${
            isSelected
              ? 'bg-[#2A8565] text-white border-[#2A8565] shadow-md shadow-[#2A8565]/25 -translate-y-0.5'
              : 'bg-white text-[#194A39] border-[#2A8565]/15 hover:border-[#2A8565]/45 hover:bg-[#EFFAF5]'
          }`;
          const sub = btn.querySelector('.age-sub');
          if (sub) {
            sub.className = `age-sub block text-[11.5px] font-medium ${
              isSelected ? 'text-white/85' : 'text-[#4D6B60]'
            }`;
          }
        });
      }

      function updateTopicTabsUI() {
        topicTabs.forEach((btn) => {
          const key = btn.dataset.topic;
          const isSelected = key === currentTopic;
          const colSpanClass = key === 'genel' ? ' sm:col-span-2 lg:col-span-1' : '';
          btn.setAttribute('aria-selected', String(isSelected));
          btn.className = `wizard-topic-tab group flex items-center lg:flex-col lg:text-center gap-3 p-3.5 rounded-3xl border-2 text-left transition-all duration-300${colSpanClass} ${
            isSelected
              ? 'bg-[#2A8565] text-white border-[#2A8565] shadow-lg shadow-[#2A8565]/25 -translate-y-0.5'
              : 'bg-white text-[#194A39] border-[#2A8565]/15 hover:border-[#2A8565]/45 hover:bg-[#EFFAF5]'
          }`;

          const sub = btn.querySelector('.tab-sub');
          if (sub) {
            sub.className = `tab-sub block text-[11px] font-medium mt-0.5 ${
              isSelected ? 'text-white/85' : 'text-[#4D6B60]'
            }`;
          }
        });
      }

      function renderWizard() {
        updateAgeButtonsUI();
        updateTopicTabsUI();

        const topic = QUIZ_DATA[currentTopic];
        const ageInfo = AGE_GROUPS[currentAge] || AGE_GROUPS['3-6'];
        const total = topic.questions.length;

        if (currentStep >= total) {
          const observed = [];
          let yesCount = 0;
          const domainScores = {};

          topic.questions.forEach((q, idx) => {
            const ans = answers[idx];
            if (ans === 'yes' || ans === 'sometimes') {
              const isFrequent = ans === 'yes';
              if (isFrequent) yesCount += 1;
              observed.push({
                label: q.shortLabel,
                frequency: isFrequent ? 'Evet, sık sık' : 'Bazen',
                isFrequent,
                domain: q.domain || null,
              });
              if (q.domain) {
                domainScores[q.domain] = (domainScores[q.domain] || 0) + (isFrequent ? 2 : 1);
              }
            }
          });

          const hasObservations = observed.length > 0;

          // Genel Kontrol için en yakın alan(lar)
          const sortedDomains = Object.entries(domainScores)
            .sort((a, b) => b[1] - a[1])
            .map(([domainName]) => domainName);
          const topDomains = sortedDomains.slice(0, 2);

          // Destek Düzeyi Göstergesi
          let supportLevel;
          if (yesCount >= 3) {
            supportLevel = {
              badge: 'Ön Değerlendirme Önerilir',
              badgeClass: 'bg-[#2A8565] text-white',
              boxClass: 'bg-[#EFFAF5] border-[#2A8565]/30',
              title: 'Oyun temelli bir ön değerlendirme çocuğunuzun günlük yaşamını çok rahatlatabilir.',
              desc: `Seçtiğiniz ${ageInfo.short} dönemi gözlemleri, ${
                currentTopic === 'genel' && topDomains.length > 0
                  ? topDomains.join(' ve ')
                  : topic.therapyName
              } alanında yapılacak keyifli bir tanışma ve değerlendirme buluşmasının size çok net bir yol haritası sunacağını gösteriyor.`,
            };
          } else if (hasObservations) {
            supportLevel = {
              badge: 'Destekleyici Takip & Ön Bilgi',
              badgeClass: 'bg-[#F4B942] text-[#1B382E]',
              boxClass: 'bg-[#FEF7E2]/70 border-[#F4B942]/45',
              title: 'Gelişimi evde küçük oyunlarla desteklemek ve aklınızdaki soruları netleştirmek için ön bilgi alabilirsiniz.',
              desc: `Gözlemleriniz günlük yaşamda hafif destekle hızla kolaylaşabilecek alanlara işaret ediyor. Aşağıdaki 2 küçük ev ipucunu hemen deneyebilir, dilerseniz Miray Hanım'la kısa bir ön sohbet yapabilirsiniz.`,
            };
          } else {
            supportLevel = {
              badge: 'Rahatlatıcı Sonuç',
              badgeClass: 'bg-[#E2F5EC] text-[#1F6B50]',
              boxClass: 'bg-[#EFFAF5] border-[#2A8565]/20',
              title: 'Bu alanda belirgin bir zorluk işaretlemediniz — bu çok sevindirici!',
              desc: 'Dilerseniz diğer alanlara da hızlıca göz atabilir veya çocuğunuzun gelişimini genel olarak desteklemek için ev önerilerinden yararlanabilirsiniz.',
            };
          }

          // Akıllı WhatsApp Mesajı
          const waLines = [
            `Merhaba Miray Hanım, web sitenizdeki 6 aşamalı Gelişim & Gözlem Pusulasını tamamladım.`,
            '',
            `• Çocuğun Yaş Aralığı: ${ageInfo.label}`,
            `• Seçilen Alan: ${topic.label}`,
          ];

          if (currentTopic === 'genel' && topDomains.length > 0) {
            waLines.push(`• Öne Çıkan Yakın Alan(lar): ${topDomains.join(', ')}`);
          }

          if (hasObservations) {
            waLines.push('', 'İşaretlediğim Gözlemler:');
            observed.forEach((item) => {
              waLines.push(`• ${item.label} (${item.frequency})`);
            });
            waLines.push('', `${topic.therapyName} için ön değerlendirme ve randevu hakkında bilgi alabilir miyim?`);
          } else {
            waLines.push('', 'Bu alanda belirgin bir zorluk işaretlemedim ancak genel gelişim desteği hakkında ön bilgi almak istiyorum.');
          }

          const waUrl = buildWhatsAppUrl(waLines.join('\n'));

          const domainMatchHtml =
            currentTopic === 'genel' && topDomains.length > 0
              ? `
                <div class="rounded-3xl bg-white border-2 border-[#2A8565]/25 p-5 mb-5 text-left shadow-sm">
                  <div class="flex items-start gap-3">
                    <span class="w-10 h-10 rounded-2xl bg-[#E2F5EC] text-[#2A8565] flex items-center justify-center shrink-0">
                      <i data-lucide="compass" class="w-5 h-5"></i>
                    </span>
                    <div>
                      <span class="block text-xs font-bold uppercase tracking-wider text-[#2A8565]">Genel Kontrol Yönlendirmesi</span>
                      <p class="text-sm sm:text-base font-display font-bold text-[#194A39] mt-0.5">
                        Gözlemleriniz en çok <span class="text-[#2A8565] underline decoration-[#F4B942] decoration-2 underline-offset-4">${topDomains.join(' ve ')}</span> alanlarına yakın görünüyor.
                      </p>
                    </div>
                  </div>
                </div>
              `
              : '';

          const summaryListHtml = hasObservations
            ? `
              <div class="rounded-3xl bg-[#EFFAF5] border border-[#2A8565]/20 p-5 sm:p-6 mb-5 text-left">
                <h4 class="font-display font-bold text-base text-[#194A39] mb-3.5 flex items-center gap-2">
                  <i data-lucide="clipboard-list" class="w-5 h-5 text-[#2A8565]"></i>
                  <span>İşaretlediğiniz Gözlemleriniz (${observed.length} / ${total})</span>
                </h4>
                <ul class="space-y-2.5">
                  ${observed
                    .map(
                      (item) => `
                      <li class="flex items-start justify-between gap-3 bg-white px-4 py-3 rounded-2xl border border-[#2A8565]/12 shadow-sm">
                        <div class="flex items-start gap-2.5">
                          <span class="w-5 h-5 mt-0.5 rounded-full ${
                            item.isFrequent ? 'bg-[#2A8565] text-white' : 'bg-[#F4B942] text-[#1B382E]'
                          } flex items-center justify-center shrink-0">
                            <i data-lucide="check" class="w-3 h-3"></i>
                          </span>
                          <span class="text-sm font-semibold text-[#1B382E] leading-snug">${item.label}</span>
                        </div>
                        <span class="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          item.isFrequent ? 'bg-[#E2F5EC] text-[#1F6B50]' : 'bg-[#FEF7E2] text-[#B9800E]'
                        }">${item.frequency}</span>
                      </li>
                    `
                    )
                    .join('')}
                </ul>
              </div>
            `
            : '';

          const homeTipsHtml = `
            <div class="rounded-3xl bg-[#FFF9F2] border border-[#F4B942]/45 p-5 sm:p-6 mb-6 text-left">
              <h4 class="font-display font-bold text-base text-[#194A39] mb-3 flex items-center gap-2">
                <span class="w-8 h-8 rounded-xl bg-[#FEF5DD] text-[#B9800E] flex items-center justify-center shrink-0">
                  <i data-lucide="sparkles" class="w-4 h-4"></i>
                </span>
                <span>Evde Bugün Deneyebileceğiniz 2 Küçük İpucu</span>
              </h4>
              <ul class="space-y-2.5">
                ${topic.homeTips
                  .map(
                    (tip, idx) => `
                    <li class="flex items-start gap-3 bg-white/90 px-4 py-3 rounded-2xl border border-[#F4B942]/30 text-sm text-[#4D6B60] leading-relaxed">
                      <span class="w-6 h-6 rounded-full bg-[#F4B942] text-[#1B382E] font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                      <span>${tip}</span>
                    </li>
                  `
                  )
                  .join('')}
              </ul>
            </div>
          `;

          wizardRoot.innerHTML = `
            <div class="wizard-animate text-center max-w-2xl mx-auto">
              <div class="w-16 h-16 mx-auto rounded-3xl bg-[#E2F5EC] border border-[#2A8565]/25 text-[#2A8565] flex items-center justify-center mb-4 shadow-soft">
                <i data-lucide="heart-handshake" class="w-8 h-8"></i>
              </div>

              <div class="flex flex-wrap items-center justify-center gap-2 mb-3">
                <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#194A39] text-white">
                  ${ageInfo.label}
                </span>
                <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border ${topic.badgeBg}">
                  ${topic.label}
                </span>
              </div>

              <h3 class="font-display font-bold text-2xl sm:text-3xl text-[#194A39] leading-tight mb-4">
                Kişisel Gözlem Özetiniz Hazır
              </h3>

              <!-- Destek Düzeyi Göstergesi -->
              <div class="rounded-3xl border-2 ${supportLevel.boxClass} p-5 sm:p-6 mb-5 text-left">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${supportLevel.badgeClass} mb-2.5">
                  ${supportLevel.badge}
                </span>
                <p class="font-display font-bold text-lg text-[#194A39] leading-snug mb-1.5">
                  ${supportLevel.title}
                </p>
                <p class="text-sm text-[#4D6B60] leading-relaxed">
                  ${supportLevel.desc}
                </p>
              </div>

              ${domainMatchHtml}
              ${summaryListHtml}
              ${homeTipsHtml}

              <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href="${waUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#2A8565] hover:bg-[#1F6B50] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#2A8565]/25 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <svg class="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
                  </svg>
                  <span>Özetimi Miray Hanım'a WhatsApp'tan Gönder</span>
                </a>

                <button
                  type="button"
                  id="wizardResetBtn"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#E2F5EC] hover:bg-[#2A8565] hover:text-white text-[#1F6B50] font-bold text-sm transition-colors"
                >
                  <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                  <span>Başka Bir Alanı Test Et</span>
                </button>
              </div>

              <p class="mt-5 text-[11.5px] text-[#769388] leading-relaxed">
                Not: Bu gözlem pusulası tıbbi bir tanı koymaz; yalnızca ebeveynlerin günlük gözlemlerini düzenli biçimde fark etmesine yardımcı olur.
              </p>

              <div class="mt-3">
                <button type="button" id="wizardReviewPrevBtn" class="text-xs font-semibold text-[#769388] hover:text-[#2A8565] transition-colors">
                  ← Yanıtlarıma geri dön
                </button>
              </div>
            </div>
          `;

          const resetBtn = document.getElementById('wizardResetBtn');
          if (resetBtn) {
            resetBtn.addEventListener('click', () => {
              const keys = Object.keys(QUIZ_DATA);
              const nextIndex = (keys.indexOf(currentTopic) + 1) % keys.length;
              currentTopic = keys[nextIndex];
              currentStep = 0;
              answers = Array(QUIZ_DATA[currentTopic].questions.length).fill(null);
              renderWizard();
              const section = document.getElementById('belirti-rehberi');
              if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          }

          const reviewBtn = document.getElementById('wizardReviewPrevBtn');
          if (reviewBtn) {
            reviewBtn.addEventListener('click', () => {
              currentStep = total - 1;
              renderWizard();
            });
          }

          refreshIcons();
          return;
        }

        const question = topic.questions[currentStep];
        const progressPercent = Math.round(((currentStep + 1) / total) * 100);
        const currentAnswer = answers[currentStep];

        const optionsHtml = ANSWER_OPTIONS.map((opt) => {
          const isChosen = currentAnswer === opt.value;
          return `
            <button
              type="button"
              data-answer="${opt.value}"
              class="wizard-answer-btn group w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 rounded-2xl border-2 font-display font-bold text-base sm:text-lg text-left transition-all duration-200 hover:-translate-y-0.5 ${
                isChosen ? opt.selectedStyle : opt.style
              }"
            >
              <span class="flex items-center gap-3.5">
                <i data-lucide="${opt.icon}" class="w-6 h-6 shrink-0 transition-colors ${
                  isChosen ? 'text-current' : opt.iconClass
                }"></i>
                <span>${opt.label}</span>
              </span>
              <i data-lucide="chevron-right" class="w-5 h-5 opacity-60 group-hover:translate-x-1 transition-transform shrink-0"></i>
            </button>
          `;
        }).join('');

        wizardRoot.innerHTML = `
          <div class="wizard-animate max-w-2xl mx-auto">
            <div class="flex flex-wrap items-center justify-between gap-2.5 mb-2.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#194A39] text-white">
                  ${ageInfo.short}
                </span>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${topic.badgeBg}">
                  ${topic.label}
                </span>
              </div>
              <span class="font-display font-bold text-sm text-[#2A8565]">
                Adım ${currentStep + 1} / ${total}
              </span>
            </div>

            <div class="w-full h-3 rounded-full bg-[#E2F5EC] overflow-hidden mb-8">
              <div
                class="h-full rounded-full bg-gradient-to-r ${topic.barGradient} transition-all duration-500 ease-out"
                style="width: ${progressPercent}%"
              ></div>
            </div>

            <div class="mb-7">
              <h3 class="font-display font-bold text-xl sm:text-[1.6rem] text-[#194A39] leading-snug">
                ${question.text}
              </h3>
              <p class="mt-3 text-sm text-[#4D6B60] bg-[#EFFAF5]/80 border border-[#2A8565]/12 rounded-2xl px-4 py-3 flex items-start gap-2.5 leading-relaxed">
                <i data-lucide="info" class="w-4 h-4 text-[#2A8565] shrink-0 mt-0.5"></i>
                <span>${question.example}</span>
              </p>
            </div>

            <div class="space-y-3 mb-7">
              ${optionsHtml}
            </div>

            <div class="pt-5 border-t border-[#2A8565]/15 flex items-center justify-between gap-4">
              <button
                type="button"
                id="wizardPrevBtn"
                ${currentStep === 0 ? 'disabled' : ''}
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-colors ${
                  currentStep === 0
                    ? 'text-[#769388]/45 cursor-not-allowed'
                    : 'text-[#4D6B60] hover:text-[#2A8565] hover:bg-[#E2F5EC]'
                }"
              >
                <i data-lucide="arrow-left" class="w-4 h-4"></i>
                <span>Önceki Soru</span>
              </button>

              <div class="flex items-center gap-1.5" aria-hidden="true">
                ${Array.from({ length: total }, (_, dot) => dot)
                  .map(
                    (dot) => `
                    <span class="h-2.5 rounded-full transition-all duration-300 ${
                      dot === currentStep
                        ? 'w-7 bg-[#2A8565]'
                        : dot < currentStep
                        ? 'w-2.5 bg-[#4DB891]'
                        : 'w-2.5 bg-[#E2F5EC]'
                    }"></span>
                  `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `;

        wizardRoot.querySelectorAll('.wizard-answer-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            answers[currentStep] = btn.dataset.answer;
            currentStep += 1;
            renderWizard();
          });
        });

        const prevBtn = document.getElementById('wizardPrevBtn');
        if (prevBtn && currentStep > 0) {
          prevBtn.addEventListener('click', () => {
            currentStep -= 1;
            renderWizard();
          });
        }

        refreshIcons();
      }

      ageButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextAge = btn.dataset.age;
          if (!AGE_GROUPS[nextAge]) return;
          currentAge = nextAge;
          renderWizard();
        });
      });

      topicTabs.forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextTopic = btn.dataset.topic;
          if (!QUIZ_DATA[nextTopic]) return;
          currentTopic = nextTopic;
          currentStep = 0;
          answers = Array(QUIZ_DATA[nextTopic].questions.length).fill(null);
          renderWizard();
        });
      });

      ageCompassTriggers.forEach((btn) => {
        btn.addEventListener('click', () => {
          const pickedAge = btn.dataset.agePick;
          if (pickedAge && AGE_GROUPS[pickedAge]) {
            currentAge = pickedAge;
            currentStep = 0;
            answers = Array(QUIZ_DATA[currentTopic].questions.length).fill(null);
            renderWizard();
          }
          const section = document.getElementById('belirti-rehberi');
          if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      const urlParams = new URLSearchParams(window.location.search);
      const requestedAlan = (urlParams.get('alan') || urlParams.get('konu') || '').toLowerCase();
      const requestedYas = urlParams.get('yas') || '';
      if (requestedAlan && QUIZ_DATA[requestedAlan]) {
        currentTopic = requestedAlan;
        answers = Array(QUIZ_DATA[currentTopic].questions.length).fill(null);
      }
      if (requestedYas && AGE_GROUPS[requestedYas]) {
        currentAge = requestedYas;
      }
      renderWizard();
    }

    /* ----------------------------------------------------------------------
       6. SSS AKORDEONU
    ---------------------------------------------------------------------- */
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.getAttribute('data-open') === 'true';

        accordionItems.forEach((other) => {
          if (other !== item) {
            other.setAttribute('data-open', 'false');
            const otherTrigger = other.querySelector('.accordion-trigger');
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          }
        });

        const nextState = !isOpen;
        item.setAttribute('data-open', String(nextState));
        trigger.setAttribute('aria-expanded', String(nextState));
      });
    });

    /* ----------------------------------------------------------------------
       7. AKILLI WHATSAPP RANDEVU FORMU
    ---------------------------------------------------------------------- */
    const appointmentForm = document.getElementById('whatsappAppointmentForm');
    const formFeedback = document.getElementById('formFeedback');
    const topicSelect = document.getElementById('therapyTopic');

    if (topicSelect) {
      const params = new URLSearchParams(window.location.search);
      const requestedTopic = params.get('konu');
      if (requestedTopic) {
        const matchOption = Array.from(topicSelect.options).find(
          (opt) => opt.value.toLowerCase() === requestedTopic.toLowerCase()
        );
        if (matchOption) {
          topicSelect.value = matchOption.value;
        }
      }
    }

    function showFormFeedback(message, type) {
      if (!formFeedback) return;
      formFeedback.textContent = message;
      formFeedback.classList.remove(
        'hidden',
        'bg-[#FDEBF2]',
        'text-[#C44872]',
        'border',
        'border-[#E87A9F]/40',
        'bg-[#EAF6FF]',
        'text-[#3A7CA5]',
        'border-[#5DA9D6]/35'
      );

      if (type === 'error') {
        formFeedback.classList.add('bg-[#FDEBF2]', 'text-[#C44872]', 'border', 'border-[#E87A9F]/40');
      } else {
        formFeedback.classList.add('bg-[#EAF6FF]', 'text-[#3A7CA5]', 'border', 'border-[#5DA9D6]/35');
      }
    }

    if (appointmentForm) {
      appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const parentNameInput = document.getElementById('parentName');
        const childAgeInput = document.getElementById('childAge');
        const noteInput = document.getElementById('parentNote');

        const parentName = parentNameInput ? parentNameInput.value.trim() : '';
        const childAge = childAgeInput ? childAgeInput.value.trim() : '';
        const topic = topicSelect ? topicSelect.value : 'Genel Değerlendirme';
        const note = noteInput ? noteInput.value.trim() : '';

        if (!parentName) {
          showFormFeedback('Lütfen adınızı ve soyadınızı yazınız.', 'error');
          if (parentNameInput) parentNameInput.focus();
          return;
        }

        if (!childAge) {
          showFormFeedback('Lütfen çocuğunuzun yaşını belirtiniz (örn: 4 yaş).', 'error');
          if (childAgeInput) childAgeInput.focus();
          return;
        }

        const lines = [
          'Merhaba Miray Hanım, web siteniz üzerinden randevu talebi oluşturuyorum.',
          '',
          `• Ad Soyad: ${parentName}`,
          `• Çocuğun Yaşı: ${childAge}`,
          `• Destek Konusu: ${topic}`,
        ];

        if (note) {
          lines.push(`• Kısa Not: ${note}`);
        }

        lines.push('', 'Uygun değerlendirme randevusu hakkında bilgi alabilir miyim?');

        const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));
        showFormFeedback('Harika! Hazırlanan mesajınızla WhatsApp penceresi açılıyor...', 'success');
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      });
    }

    /* ----------------------------------------------------------------------
       8. INTERSECTION OBSERVER SCROLL REVEAL & PARLAYARAK AÇILAN YAZILAR
    ---------------------------------------------------------------------- */
    const revealEls = document.querySelectorAll('.reveal, .reveal-glow');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    /* ----------------------------------------------------------------------
       9. ETKİLEŞİMLİ (TIKLANABİLİR) ŞİRİN FİGÜRLER
          - .interactive-sun     : Büyüme + hafif dönüş + sıcak altın ışık halesi
          - .interactive-cloud   : Zıplama/sallanma + 5 pastel mavi yağmur damlası
          - .interactive-rainbow : Yeniden çizilme + parıltı + minik yıldızlar
          - .interactive-star    : 360° dönüş + zıplama + parlama
    ---------------------------------------------------------------------- */
    const SVG_NS = 'http://www.w3.org/2000/svg';

    function triggerClassAnimation(el, className, durationMs) {
      if (el._animTimer) {
        clearTimeout(el._animTimer);
      }
      el.classList.remove(className);
      void el.offsetWidth;
      el.classList.add(className);
      el._animTimer = setTimeout(() => {
        el.classList.remove(className);
        el._animTimer = null;
      }, durationMs);
    }

    function spawnSunHalo(sunEl) {
      const ring = document.createElement('span');
      ring.className = 'sun-halo-ring';
      ring.setAttribute('aria-hidden', 'true');
      sunEl.appendChild(ring);
      setTimeout(() => ring.remove(), 900);
    }

    function spawnCloudRaindrops(cloudEl) {
      const dropPositions = [22, 36, 50, 64, 78];
      const dropDelays = [0, 90, 45, 145, 195];
      const dropColors = ['#7EC4E8', '#5DA9D6', '#8FD3F4', '#6BB8E4', '#9BD8F6'];

      dropPositions.forEach((leftPct, idx) => {
        const drop = document.createElementNS(SVG_NS, 'svg');
        drop.setAttribute('viewBox', '0 0 12 16');
        drop.setAttribute('aria-hidden', 'true');
        drop.setAttribute('class', 'cloud-raindrop');
        drop.style.left = `${leftPct}%`;
        drop.style.animationDelay = `${dropDelays[idx]}ms`;

        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', 'M6 1C6 1 11 6.8 11 10.4A5 5 0 0 1 1 10.4C1 6.8 6 1 6 1Z');
        path.setAttribute('fill', dropColors[idx % dropColors.length]);
        drop.appendChild(path);

        cloudEl.appendChild(drop);
        setTimeout(() => drop.remove(), 1120);
      });
    }

    function spawnRainbowStars(rainbowEl) {
      const stars = [
        { left: '12%', top: '18%', tx: '-16px', ty: '-16px', color: '#F4B942', delay: 80 },
        { left: '48%', top: '4%', tx: '2px', ty: '-22px', color: '#E87A9F', delay: 160 },
        { left: '84%', top: '16%', tx: '18px', ty: '-14px', color: '#F4B942', delay: 240 },
        { left: '28%', top: '36%', tx: '-14px', ty: '-10px', color: '#7EC4E8', delay: 320 },
        { left: '72%', top: '34%', tx: '14px', ty: '-12px', color: '#E07A5F', delay: 390 },
      ];

      stars.forEach((cfg) => {
        const star = document.createElementNS(SVG_NS, 'svg');
        star.setAttribute('viewBox', '0 0 24 24');
        star.setAttribute('aria-hidden', 'true');
        star.setAttribute('class', 'rainbow-burst-star');
        star.style.left = cfg.left;
        star.style.top = cfg.top;
        star.style.setProperty('--tx', cfg.tx);
        star.style.setProperty('--ty', cfg.ty);
        star.style.animationDelay = `${cfg.delay}ms`;

        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', 'M12 2l2.6 6.8L21.5 11l-6.9 2.2L12 20l-2.6-6.8L2.5 11l6.9-2.2L12 2Z');
        path.setAttribute('fill', cfg.color);
        star.appendChild(path);

        rainbowEl.appendChild(star);
        setTimeout(() => star.remove(), 1450);
      });
    }

    document.querySelectorAll('.interactive-sun').forEach((el) => {
      el.addEventListener('click', () => {
        triggerClassAnimation(el, 'is-shining', 920);
        spawnSunHalo(el);
      });
    });

    document.querySelectorAll('.interactive-cloud').forEach((el) => {
      el.addEventListener('click', () => {
        triggerClassAnimation(el, 'is-raining', 820);
        spawnCloudRaindrops(el);
      });
    });

    document.querySelectorAll('.interactive-rainbow').forEach((el) => {
      el.addEventListener('click', () => {
        el.classList.remove('hero-rainbow-intro');
        triggerClassAnimation(el, 'is-drawing', 1650);
        spawnRainbowStars(el);
      });
    });

    document.querySelectorAll('.interactive-star').forEach((el) => {
      el.addEventListener('click', () => {
        triggerClassAnimation(el, 'is-spinning', 800);
      });
    });

    /* ----------------------------------------------------------------------
       10. UZMANLIK ALANLARI PARILTILI & GÖKKUŞAKLI DETAY MODALI (hizmetler.html)
    ---------------------------------------------------------------------- */
    const therapyModal = document.getElementById('therapyDetailModal');
    const therapyModalHeader = document.getElementById('therapyModalHeader');
    const therapyModalBadge = document.getElementById('therapyModalBadge');
    const therapyModalTitle = document.getElementById('therapyModalTitle');
    const therapyModalSubtitle = document.getElementById('therapyModalSubtitle');
    const therapyModalBody = document.getElementById('therapyModalBody');
    const therapyModalCloseBtn = document.getElementById('therapyModalCloseBtn');

    if (therapyModal && therapyModalBody) {
      const THERAPY_DETAILS = {
        'duyu-butunleme': {
          badge: 'Duyusal Denge & Oyun Temelli Destek',
          title: 'Duyu Bütünleme Terapisi',
          subtitle: 'Duyusal işlemleme, motor planlama, beden farkındalığı, dikkat ve öz regülasyon desteği.',
          paragraphs: [
            'Duyu bütünleme, bireyin çevresinden ve kendi bedeninden aldığı duyusal bilgileri merkezi sinir sisteminde organize etmesi, anlamlandırması ve bu bilgilere uygun yanıt oluşturması sürecidir.',
            'Duyusal bilgilerin işlenmesinde yaşanan güçlükler; çocuğun dikkatini sürdürmesini, duygularını ve davranışlarını düzenlemesini, motor planlama becerilerini, öğrenme süreçlerini ve günlük yaşama katılımını etkileyebilir.',
            'Duyu bütünleme terapisi, çocuğun bireysel duyusal ihtiyaçları doğrultusunda bu süreçleri desteklemeyi ve günlük yaşamda daha bağımsız, işlevsel ve aktif bir katılım sağlamasını hedefler.',
          ],
          signs: [
            'Saç tarama, tırnak kesme, diş fırçalama ve duş alma sırasında zorlanma',
            'Kıyafet etiketlerine, farklı dokulara, seslere ve ışığa karşı hassasiyet',
            'Sürekli hareket etme, dönme, zıplama ve çarpma ihtiyacı',
            'Salıncak, yükseklik ve hareket içeren aktivitelerden kaçınma',
            'Sık düşme, sakarlık, denge ve koordinasyon güçlükleri',
            'Beden farkındalığında ve uyguladığı kuvveti ayarlamada zorlanma',
            'Yeni hareketleri öğrenme, taklit etme ve motor planlama güçlükleri',
            'Dikkatini toplama ve sürdürmede zorlanma',
            'Dürtülerini kontrol etme ve davranışlarını düzenlemede güçlük',
            'Duygusal tepkilerini düzenleme ve sakinleşmede zorlanma',
            'Kalabalık ve yoğun uyaran içeren ortamlarda çabuk bunalma',
            'Aktivite geçişlerine ve günlük rutinlerdeki değişikliklere uyum sağlamakta zorlanma',
            'Kalem kullanma, makas kullanma ve giyinme gibi günlük yaşam becerilerinde güçlük',
            'Yiyeceklerin dokusuna, kokusuna ve tadına karşı hassasiyet',
          ],
          sessionInfo:
            'Her çocuğun duyusal profiline ve gelişimsel ihtiyaçlarına özgü planlanan oyun temelli terapötik aktivitelerle duyusal işlemleme, motor planlama, beden farkındalığı, dikkat ve öz regülasyon becerilerini destekliyor; bu becerilerin günlük yaşama yansımasını hedefliyoruz.',
          waMessage:
            'Merhaba Miray Hanım, Duyu Bütünleme Terapisi detay rehberinizi inceledim. Çocuğum için ön değerlendirme ve seans süreci hakkında bilgi alabilir miyim?',
        },

        'beslenme-terapisi': {
          badge: 'Somatosensoriyel Temelli Beslenme Yaklaşımı',
          title: 'Beslenme Terapisi',
          subtitle: 'Besin çeşitliliğini artırma ve besinlerle güvenli, olumlu, sürdürülebilir bir ilişki kurma desteği.',
          paragraphs: [
            'Beslenme; duyusal, motor, bilişsel, duygusal ve fizyolojik süreçlerin bir arada çalışmasını gerektiren çok yönlü bir günlük yaşam becerisidir. Çocukların beslenme sırasında yaşadığı güçlükler yalnızca yemek seçiciliğinden değil; duyusal bilgileri işlemleme, oral duyusal farkındalık, oral-motor beceriler ve beden regülasyonu gibi alanlardaki güçlüklerden de kaynaklanabilir.',
            'Somatosensoriyel temelli beslenme terapisi, beslenme güçlüklerinin altında yatan faktörleri bütüncül bir bakış açısıyla ele alarak çocuğun beslenme becerilerini geliştirmeyi, besin çeşitliliğini artırmayı ve beslenme ile güvenli, olumlu ve sürdürülebilir bir ilişki kurmasını desteklemeyi hedefler.',
          ],
          signs: [
            'Sınırlı sayıda ve çeşitte besin tüketme',
            'Yeni yiyecekleri denemeye karşı yoğun direnç gösterme',
            'Yiyeceklerin kokusuna, tadına, dokusuna ve sıcaklığına karşı hassasiyet',
            'Pütürlü, karışık kıvamlı veya farklı dokudaki besinleri tüketmekte zorlanma',
            'Yiyeceği gördüğünde, kokladığında veya ağzına aldığında öğürme',
            'Yiyeceklere dokunmaktan ve ellerinin kirlenmesinden kaçınma',
            'Yalnızca belirli marka, renk, şekil veya sunumdaki yiyecekleri kabul etme',
            'Besinlerin birbirine temas etmesinden rahatsız olma',
            'Ek gıdaya ve farklı besin kıvamlarına geçişte zorlanma',
            'Çiğneme, besini ağız içerisinde yönetme ve ağızda biriktirme ile ilgili güçlükler',
            'Ağzına gereğinden fazla yiyecek doldurma',
            'Açlık ve tokluk sinyallerini fark etmede güçlük',
            'Yemek sırasında masada kalmakta ve bedenini düzenlemekte zorlanma',
            'Yemek saatlerinde yoğun kaygı, ağlama ve kaçınma davranışları',
            'Bağımsız beslenme becerilerinde güçlük',
            'Beslenme rutinlerinin ve ortamının değişmesine uyum sağlayamama',
          ],
          sessionInfo:
            'Beslenme güçlüklerinin altında yatan duyusal ve motor süreçleri değerlendirerek çocuğa özgü bir terapi programı oluşturuyoruz. Somatosensoriyel temelli aktivitelerle duyusal işlemleme, oral farkındalık, regülasyon ve beslenme becerilerini destekliyor; besinlerle güvenli ve olumlu bir ilişki kurulmasını hedefliyoruz.',
          waMessage:
            'Merhaba Miray Hanım, Beslenme Terapisi detay rehberinizi inceledim. Çocuğumun beslenme süreci için ön değerlendirme hakkında bilgi alabilir miyim?',
        },

        dehb: {
          badge: 'Dikkat, Yürütücü İşlevler & Öz Regülasyon',
          title: 'Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)',
          subtitle: 'Duyusal, bilişsel ve yürütücü işlev becerilerini destekleyerek günlük yaşama işlevsel katılım.',
          paragraphs: [
            'Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB); dikkat, dürtü kontrolü, aktivite düzeyinin düzenlenmesi ve yürütücü işlev becerilerini etkileyebilen nörogelişimsel bir bozukluktur.',
            'DEHB’li çocuklar dikkatlerini sürdürmenin yanı sıra bilgiyi zihinde tutma ve kullanma, planlama, problem çözme, zaman yönetimi, duygusal regülasyon ve günlük yaşamlarını organize etme gibi alanlarda da güçlük yaşayabilirler.',
            'Ergoterapi sürecinde çocuğun bireysel ihtiyaçları doğrultusunda duyusal, bilişsel ve yürütücü işlev becerilerini destekleyerek akademik, sosyal ve günlük yaşam aktivitelerine daha bağımsız ve işlevsel katılımını hedefliyoruz.',
          ],
          signs: [
            'Dikkatini toplama ve sürdürmede güçlük',
            'Çevresel uyaranlar nedeniyle dikkatin kolayca dağılması',
            'Başladığı aktiviteyi veya ödevi tamamlamakta zorlanma',
            'Çok aşamalı yönergeleri takip etme ve hatırlamada güçlük',
            'Bilgiyi zihinde tutma ve kullanmada zorlanma (çalışma belleği)',
            'Düşünmeden hareket etme ve dürtülerini kontrol edememe',
            'Sıra bekleme ve davranışlarını uygun zamanda durdurmada güçlük',
            'Sürekli hareket etme ihtiyacı ve aktivite düzeyini düzenleyememe',
            'Planlama, organizasyon ve sıralama becerilerinde güçlük',
            'Zamanı yönetme ve görevlerini önceliklendirmede zorlanma',
            'Bir aktiviteden diğerine geçişte ve değişen durumlara uyum sağlamada güçlük',
            'Problem çözme ve alternatif çözüm yolları geliştirmede zorlanma',
            'Kendi hatalarını fark etme ve düzeltmede güçlük',
            'Sık eşya kaybetme ve günlük sorumluluklarını unutma',
            'Duygularını düzenleme ve hayal kırıklığıyla baş etmede zorlanma',
            'Akran ilişkilerinde ve sosyal ortamlarda davranışlarını düzenlemede güçlük',
            'Akademik ve günlük yaşam aktivitelerini bağımsız olarak sürdürmede zorlanma',
          ],
          sessionInfo:
            'Çocuğun bireysel ihtiyaçlarına özgü planlanan duyusal-motor ve bilişsel temelli terapötik aktivitelerle dikkat, çalışma belleği, dürtü kontrolü, bilişsel esneklik, planlama ve öz regülasyon becerilerini destekliyor; kazanılan becerilerin akademik, sosyal ve günlük yaşama aktarılmasını hedefliyoruz.',
          waMessage:
            'Merhaba Miray Hanım, DEHB ergoterapi detay rehberinizi inceledim. Çocuğumun dikkat ve yürütücü işlev becerileri için bilgi ve randevu alabilir miyim?',
        },

        otizm: {
          badge: 'Çocuk Merkezli & DIR Floortime Temelli Yaklaşım',
          title: 'Otizm Spektrum Bozukluğu (OSB)',
          subtitle: 'Güvenli ilişki, duyusal regülasyon, ortak dikkat, karşılıklı iletişim ve oyun becerileri desteği.',
          paragraphs: [
            'Otizm Spektrum Bozukluğu (OSB); sosyal iletişim, karşılıklı etkileşim, davranış örüntüleri ve ilgi alanlarında farklılıklarla karakterize nörogelişimsel bir durumdur. Otizmli çocuklarda duyusal işlemleme, motor planlama, duygusal regülasyon, oyun becerileri, bilişsel esneklik ve günlük yaşam becerilerinde farklılıklar görülebilir.',
            'Ergoterapi sürecinde her çocuğun bireysel farklılıklarını, güçlü yönlerini, ilgi alanlarını ve gelişimsel ihtiyaçlarını temel alarak bütüncül bir yaklaşım benimsiyoruz. Çocuğun çevresiyle anlamlı etkileşim kurmasını, gelişimsel becerilerini desteklemeyi ve günlük yaşam aktivitelerine mümkün olduğunca bağımsız ve aktif katılımını hedefliyoruz.',
          ],
          signs: [
            'Duyusal uyaranlara karşı aşırı hassasiyet veya düşük duyarlılık',
            'Yoğun duyusal arayış ve duyusal uyaranları düzenlemede güçlük',
            'Duygusal ve davranışsal regülasyon güçlükleri',
            'Ortak dikkat oluşturma ve sürdürmede zorlanma',
            'Karşılıklı etkileşim başlatma ve sürdürmede güçlük',
            'Çevresindeki kişilerle ortak oyun kurmakta zorlanma',
            'Oyun çeşitliliğinin sınırlı olması ve oyunları geliştirmede güçlük',
            'İşlevsel ve sembolik oyun becerilerinde güçlük',
            'Motor taklit, beden farkındalığı ve motor planlama (praksi) güçlükleri',
            'Denge, koordinasyon ve bilateral koordinasyon güçlükleri',
            'Yeni aktivitelere katılmada ve değişen durumlara uyum sağlamada zorlanma',
            'Bilişsel esneklik ve problem çözme becerilerinde güçlük',
            'Dikkat, çalışma belleği ve yürütücü işlev becerilerinde güçlük',
            'Sosyal ipuçlarını, duyguları ve başkalarının bakış açılarını anlamlandırmada zorlanma',
            'İstek ve ihtiyaçlarını ifade etme ve işlevsel iletişim kurmada güçlük',
            'Açlık, tokluk ve tuvalet ihtiyacı gibi bedensel sinyalleri fark etmede zorlanma',
            'Beslenme, uyku ve günlük yaşam rutinlerinde yaşanan güçlükler',
            'Giyinme, kişisel hijyen ve tuvalet gibi öz bakım becerilerinde zorlanma',
            'Ev, okul ve sosyal ortamlardaki aktivitelere katılımda güçlük',
          ],
          sessionInfo:
            'Çocuğun bireysel duyusal profili ve gelişimsel ihtiyaçları doğrultusunda planlanan duyusal-motor aktiviteler ve DIR Floortime temelli etkileşimli oyunlarla regülasyon, ortak dikkat, karşılıklı iletişim, motor planlama ve oyun becerilerini destekliyoruz. Güvenli ilişkiyi ve çocuğun aktif katılımını temel alarak kazanılan becerilerin günlük yaşama aktarılmasını hedefliyoruz.',
          waMessage:
            'Merhaba Miray Hanım, Otizm Spektrum Bozukluğu (OSB) ergoterapi detay rehberinizi inceledim. Çocuğum için değerlendirme ve terapi süreci hakkında bilgi alabilir miyim?',
        },

        disleksi: {
          badge: 'Çok Duyulu Öğrenme & Nörobilişsel Destek',
          title: 'Disleksi (Özgül Öğrenme Güçlüğü)',
          subtitle: 'Görsel-işitsel algı, çalışma belleği, dikkat, yürütücü işlevler ve akademik bağımsızlık desteği.',
          paragraphs: [
            'Disleksi, özgül öğrenme güçlüğünün özellikle okuma doğruluğunu, okuma akıcılığını, sözcük tanıma ve yazım becerilerini etkileyen nörogelişimsel bir türüdür. Disleksili çocuklarda öğrenme süreçlerine eşlik eden çalışma belleği, dikkat, bilgi işlemleme hızı, görsel-işitsel algı ve yürütücü işlev becerilerinde de güçlükler görülebilir.',
            'Ergoterapi sürecinde çocuğun akademik performansını etkileyen duyusal, motor, algısal ve bilişsel faktörleri bütüncül bir bakış açısıyla değerlendiriyoruz. Öğrenmeyi destekleyen temel becerilerin geliştirilmesini, çocuğun etkili öğrenme stratejileri kazanmasını ve akademik yaşama daha bağımsız katılımını hedefliyoruz.',
          ],
          signs: [
            'Okuma, yazma ve okuduğunu anlamada yaşanan güçlükler',
            'Harf, sayı ve sembolleri ayırt etmede zorlanma',
            'Okuma sırasında satır atlama ve kaldığı yeri kaybetme',
            'Sağ-sol ayrımı, yön tayini ve mekânsal algı güçlükleri',
            'Görsel ayırt etme, şekil-zemin algısı ve görsel tarama becerilerinde güçlük',
            'Görsel ve işitsel çalışma belleğinde zorlanma',
            'İşitsel bilgileri takip etme, anlamlandırma ve hatırlamada güçlük',
            'Bilgiyi işlemleme hızının yavaş olması',
            'Dikkatini toplama ve sürdürmede zorlanma',
            'Çok aşamalı yönergeleri takip etme ve sıralama güçlükleri',
            'Öğrenilen bilgiyi hatırlama ve farklı durumlarda kullanmada güçlük',
            'Planlama, organizasyon ve zaman yönetimi güçlükleri',
            'Problem çözme ve bilişsel esneklik becerilerinde güçlük',
            'Kendi öğrenme sürecini yönetme ve hatalarını fark etmede güçlük',
            'El-göz koordinasyonu ve görsel-motor entegrasyon güçlükleri',
            'Yazı yazarken harf boyutlarını, satırları ve boşlukları düzenleyememe',
            'Tahtadan deftere bilgi aktarmada zorlanma',
            'Akademik görevlerden kaçınma, başarısızlık kaygısı ve akademik özgüvenin azalması',
          ],
          sessionInfo:
            'Öğrenme süreçlerini destekleyen duyusal-motor ve nörobilişsel becerileri, çocuğa özgü planlanan çok duyulu terapötik aktivitelerle ele alıyoruz. Görsel-işitsel algı, çalışma belleği, dikkat, yürütücü işlevler ve üst bilişsel becerileri destekleyerek akademik bağımsızlığı artırmayı hedefliyoruz.',
          waMessage:
            'Merhaba Miray Hanım, Disleksi (Özgül Öğrenme Güçlüğü) ergoterapi detay rehberinizi inceledim. Çocuğum için değerlendirme randevusu hakkında bilgi alabilir miyim?',
        },

        'gunluk-yasam': {
          badge: 'Aktivite Analizi & Bağımsızlık Desteği',
          title: 'Günlük Yaşam Becerileri',
          subtitle: 'Motor planlama, koordinasyon, ince motor beceriler ve yürütücü işlevlerle günlük bağımsızlık.',
          paragraphs: [
            'Günlük yaşam becerileri, çocuğun yaşına ve gelişimsel düzeyine uygun olarak günlük ihtiyaçlarını karşılamasını, sorumluluklarını yerine getirmesini ve yaşamına aktif katılım sağlamasını mümkün kılan temel becerilerdir.',
            'Bu becerilerin gelişiminde duyusal işlemleme, beden farkındalığı, motor planlama, ince ve kaba motor beceriler, koordinasyon ve yürütücü işlevler önemli rol oynar.',
            'Ergoterapi sürecinde çocuğun günlük yaşam aktivitelerinde karşılaştığı güçlüklerin altında yatan faktörleri değerlendirerek bağımsızlığını, öz yeterlilik duygusunu ve yaşam kalitesini desteklemeyi hedefliyoruz.',
          ],
          signs: [
            'Bağımsız giyinme ve soyunmada zorlanma',
            'Düğme ilikleme, fermuar çekme ve ayakkabı bağlama güçlükleri',
            'Kıyafetlerini doğru yönde ve sırada giymekte zorlanma',
            'Kaşık, çatal ve bardak kullanma becerilerinde güçlük',
            'Bağımsız yemek yeme ve yemek hazırlığına katılmada zorlanma',
            'Diş fırçalama, el yıkama, saç tarama ve duş alma becerilerinde güçlük',
            'Tuvalet ihtiyacını fark etme ve tuvalet rutinini bağımsız sürdürmede zorlanma',
            'Kişisel hijyen alışkanlıklarını kazanma ve sürdürmede güçlük',
            'İnce motor beceriler, el becerileri ve kavrama kuvvetinde yetersizlik',
            'İki elini koordineli kullanmada zorlanma',
            'Beden farkındalığı ve motor planlama güçlükleri',
            'Günlük aktiviteleri başlatma, sıralama ve tamamlamada zorlanma',
            'Günlük rutinleri organize etme ve zaman yönetimi güçlükleri',
            'Okul çantasını hazırlama ve kişisel eşyalarını düzenlemede zorlanma',
            'Yaşına uygun ev içi sorumlulukları yerine getirmede güçlük',
            'Günlük aktivitelerde karşılaştığı problemlere çözüm üretmede zorlanma',
            'Günlük yaşam aktivitelerinde sürekli yetişkin desteğine ihtiyaç duyma',
            'Yeni ortamlara ve değişen günlük rutinlere uyum sağlamada güçlük',
          ],
          sessionInfo:
            'Günlük yaşam aktivitelerindeki güçlüklerin altında yatan duyusal, motor ve bilişsel faktörleri değerlendiriyoruz. Aktivite analizi ve işlevsel terapötik çalışmalarla motor planlama, koordinasyon, ince motor beceriler ve yürütücü işlevleri destekleyerek çocuğun günlük yaşamda bağımsızlığını artırmayı hedefliyoruz.',
          waMessage:
            'Merhaba Miray Hanım, Günlük Yaşam Becerileri ergoterapi detay rehberinizi inceledim. Çocuğumun öz bakım ve günlük yaşam becerileri için ön değerlendirme hakkında bilgi alabilir miyim?',
        },
      };

      let lastModalTrigger = null;

      function renderTherapyModal(key) {
        const data = THERAPY_DETAILS[key];
        if (!data) return false;

        if (therapyModalBadge) therapyModalBadge.textContent = data.badge;
        if (therapyModalTitle) therapyModalTitle.textContent = data.title;
        if (therapyModalSubtitle) therapyModalSubtitle.textContent = data.subtitle;

        const waUrl = buildWhatsAppUrl(data.waMessage);

        therapyModalBody.innerHTML = `
          <!-- 1. Kapsamlı Klinik Açıklama -->
          <div class="rounded-2xl bg-[#FAF9FF] border border-[#6D5BD0]/15 p-5 sm:p-6">
            <h3 class="font-display font-bold text-lg text-[#362B66] mb-3 flex items-center gap-2">
              <span class="w-7 h-7 rounded-xl bg-[#EDE9FE] text-[#6D5BD0] flex items-center justify-center shrink-0">
                <i data-lucide="book-open-check" class="w-4 h-4"></i>
              </span>
              <span>Genel Bakış &amp; Yaklaşımımız</span>
            </h3>
            <div class="space-y-3 text-sm sm:text-[15px] text-[#5C5574] leading-relaxed">
              ${data.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}
            </div>
          </div>

          <!-- 2. Hangi Durumlarda Destek Veririz? (Tüm Maddeler - 2 Sütunlu Liste) -->
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <h3 class="font-display font-bold text-lg text-[#362B66] flex items-center gap-2">
                <span class="w-7 h-7 rounded-xl bg-[#FFF3EE] text-[#D87D66] flex items-center justify-center shrink-0">
                  <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                </span>
                <span>Hangi Durumlarda Destek Veririz?</span>
              </h3>
              <span class="inline-flex items-center px-3 py-1 rounded-full bg-[#EDE9FE] text-[#6D5BD0] text-xs font-bold">
                ${data.signs.length} Madde
              </span>
            </div>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${data.signs
                .map(
                  (sign) => `
                  <li class="flex items-start gap-2.5 rounded-2xl bg-white border border-[#6D5BD0]/14 px-3.5 py-2.5 text-[13.5px] sm:text-sm text-[#5C5574] shadow-sm leading-snug">
                    <span class="w-5 h-5 mt-0.5 rounded-full bg-[#EDE9FE] text-[#6D5BD0] flex items-center justify-center shrink-0">
                      <i data-lucide="check" class="w-3 h-3"></i>
                    </span>
                    <span>${sign}</span>
                  </li>
                `
                )
                .join('')}
            </ul>
          </div>

          <!-- 3. Seanslarımızda Neler Yapıyoruz? -->
          <div class="rounded-2xl bg-gradient-to-br from-[#FEF5DD]/70 via-[#FFF8F2] to-[#F5F3FF] border-2 border-[#6D5BD0]/18 p-5 sm:p-6">
            <h3 class="font-display font-bold text-lg text-[#362B66] mb-2.5 flex items-center gap-2">
              <span class="w-8 h-8 rounded-xl bg-white text-[#6D5BD0] border border-[#6D5BD0]/15 flex items-center justify-center shrink-0 shadow-sm">
                <i data-lucide="sparkles" class="w-4 h-4"></i>
              </span>
              <span>Seanslarımızda Neler Yapıyoruz?</span>
            </h3>
            <p class="text-sm sm:text-[15px] text-[#5C5574] leading-relaxed">
              ${data.sessionInfo}
            </p>
          </div>

          <!-- 4. WhatsApp Danışma Çağrısı -->
          <div class="rounded-3xl bg-gradient-to-br from-[#EDE9FE] via-[#FFF8F2] to-[#FEF5DD] border-2 border-[#6D5BD0]/20 p-5 sm:p-6">
            <div class="flex flex-col sm:flex-row items-center gap-3">
              <a
                href="${waUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#6D5BD0] hover:bg-[#5846B8] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#6D5BD0]/30 hover:-translate-y-0.5 transition-all"
              >
                <svg class="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
                </svg>
                <span>Bu Alanda Miray Hanım'a WhatsApp'tan Danışın</span>
              </a>
              <button
                type="button"
                data-close-modal
                class="w-full sm:w-auto px-5 py-4 rounded-full bg-white hover:bg-[#EDE9FE] text-[#362B66] font-bold text-sm border border-[#6D5BD0]/20 transition-colors"
              >
                Kapat
              </button>
            </div>
          </div>
        `;

        therapyModalBody.scrollTop = 0;
        refreshIcons();
        return true;
      }

      function openTherapyModal(key, triggerEl) {
        if (!renderTherapyModal(key)) return;
        lastModalTrigger = triggerEl || null;

        therapyModal.classList.remove('hidden');
        therapyModal.classList.add('flex');
        therapyModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');

        // Gökkuşağı & yıldız açılış animasyonunu her seferinde tazele
        if (therapyModalHeader) {
          therapyModalHeader.classList.remove('is-animating');
          void therapyModalHeader.offsetWidth;
          therapyModalHeader.classList.add('is-animating');
        }

        requestAnimationFrame(() => {
          therapyModal.classList.add('is-open');
        });

        if (therapyModalCloseBtn) {
          setTimeout(() => therapyModalCloseBtn.focus(), 60);
        }
      }

      function closeTherapyModal() {
        if (therapyModal.classList.contains('hidden')) return;
        therapyModal.classList.remove('is-open');
        therapyModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');

        setTimeout(() => {
          therapyModal.classList.add('hidden');
          therapyModal.classList.remove('flex');
          if (therapyModalHeader) therapyModalHeader.classList.remove('is-animating');
          if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
            lastModalTrigger.focus();
          }
        }, 220);
      }

      document.querySelectorAll('[data-therapy-modal]').forEach((trigger) => {
        const key = trigger.getAttribute('data-therapy-modal');
        trigger.addEventListener('click', (e) => {
          e.preventDefault();
          openTherapyModal(key, trigger);
        });
        if (trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
          trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openTherapyModal(key, trigger);
            }
          });
        }
      });

      if (therapyModalCloseBtn) {
        therapyModalCloseBtn.addEventListener('click', closeTherapyModal);
      }

      therapyModal.addEventListener('click', (e) => {
        if (e.target === therapyModal || e.target.closest('[data-close-modal]')) {
          closeTherapyModal();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !therapyModal.classList.contains('hidden')) {
          closeTherapyModal();
        }
      });
    }

    refreshIcons();
  });
})();
