document.addEventListener("DOMContentLoaded", () => {

    // ===========================================================
    // HAFTA 6: Dinamik Tablo Yönetimi (CRUD)
    // CRUD = Create (ekle), Read (oku/listele), Update (güncelle), Delete (sil)
    // Artık ilanlar HTML'de sabit yazılı DEĞİL. Hepsi aşağıdaki "ilanlar"
    // dizisinde duruyor ve tabloyu JavaScript ile her seferinde baştan çiziyoruz.
    // Veri değişince -> diziyi güncelle -> localStorage'a kaydet -> tabloyu yeniden çiz
    // ===========================================================


    // ---------- ORTAK FONKSİYONLAR ----------

    // kayıtlı profili okur, yoksa null döner (birçok sayfada lazım)
    function profiliOku() {
        const kayitliMetin = localStorage.getItem("profil");
        if (kayitliMetin === null) {
            return null;
        }
        return JSON.parse(kayitliMetin);
    }

    // HAFTA 6: il -> ilçeler. Bir il seçilince sadece o ilin ilçeleri gösterilecek
    const ilIlceler = {
        "Ankara": ["Çankaya", "Yenimahalle", "Etimesgut", "Keçiören", "Gölbaşı", "Sincan"],
        "İstanbul": ["Kadıköy", "Beşiktaş", "Ataşehir", "Pendik", "Tuzla", "Başakşehir"],
        "İzmir": ["Bornova", "Karşıyaka", "Konak", "Gaziemir"],
        "Eskişehir": ["Tepebaşı", "Odunpazarı"],
        "Bursa": ["Nilüfer", "Osmangazi", "Yıldırım"],
        "Kocaeli": ["Gebze", "İzmit", "Darıca"]
    };

    // il select kutusunu doldurur
    function illeriDoldur(ilSelect) {
        let secenekler = '<option value="">İl seçin</option>';
        // for...in -> nesnedeki her anahtarı (il adını) sırayla verir
        for (let il in ilIlceler) {
            secenekler = secenekler + `<option value="${il}">${il}</option>`;
        }
        ilSelect.innerHTML = secenekler;
    }

    // seçilen ile göre ilçe select kutusunu doldurur
    function ilceleriDoldur(il, ilceSelect) {
        if (il === "") {
            ilceSelect.innerHTML = '<option value="">Önce il seçin</option>';
            return;
        }
        let secenekler = '<option value="">İlçe seçin</option>';
        ilIlceler[il].forEach((ilce) => {
            secenekler = secenekler + `<option value="${ilce}">${ilce}</option>`;
        });
        ilceSelect.innerHTML = secenekler;
    }

    // İngilizce seviyelerini karşılaştırabilmek için sayıya çeviriyoruz: B1=1, B2=2, C1=3
    function dilPuani(seviye) {
        if (seviye === "C1") {
            return 3;
        } else if (seviye === "B2") {
            return 2;
        } else {
            return 1;
        }
    }

    // Hafta 4'teki hata göster / gizle işini tek fonksiyona aldım
    function hataKontrol(kutu, mesaj, hataVarMi) {
        if (hataVarMi) {
            kutu.classList.add("hata");
            mesaj.classList.remove("gizli");
        } else {
            kutu.classList.remove("hata");
            mesaj.classList.add("gizli");
        }
    }




    // KARANLIK MOD
    const temaDugmesi = document.getElementById("tema");

    if (localStorage.getItem("tema") === "karanlik") {
        document.body.classList.add("karanlik");
    }

    function temaYazisiniGuncelle() {
        if (document.body.classList.contains("karanlik")) {
            temaDugmesi.textContent = "☀️ Aydınlık";
        } else {
            temaDugmesi.textContent = "🌙 Karanlık";
        }
    }

    if (temaDugmesi) {
        temaYazisiniGuncelle();

        temaDugmesi.addEventListener("click", () => {
            document.body.classList.toggle("karanlik");
            temaYazisiniGuncelle();

            if (document.body.classList.contains("karanlik")) {
                localStorage.setItem("tema", "karanlik");
            } else {
                localStorage.setItem("tema", "aydinlik");
            }
        });
    }




    // main.html'de saate göre selamlama
    const selamlamaKutusu = document.getElementById("karsilama-mesaji");
    if (selamlamaKutusu) {
        const saat = new Date().getHours();
        let mesaj = "Hoş Geldiniz!";
        if (saat >= 6 && saat < 12) {
            mesaj = "Günaydın! Kariyerine güçlü bir stajla başla.";
        } else if (saat >= 12 && saat < 18) {
            mesaj = "Tünaydın! Güncel staj fırsatlarını kaçırma.";
        } else {
            mesaj = "İyi akşamlar! Geleceğin için yeni ilanları incele.";
        }

        const profil = profiliOku();
        if (profil !== null) {
            mesaj = mesaj + " Tekrar hoş geldin, " + profil.bolum + " adayı!";
        }

        selamlamaKutusu.textContent = mesaj;
    }




    // ===========================================================
    // info.html - PROFİL FORMU
    // ===========================================================
    const profilFormu = document.getElementById("notFormu");
    const sonucAlani = document.getElementById("profil-ozet-alani");

    function kartiGoster(profil) {
        let cinsiyetYazi = "Erkek";
        if (profil.cinsiyet === "female") {
            cinsiyetYazi = "Kadın";
        }

        // HAFTA 6: konum (eski kayıtlarda il yoksa "Belirtilmedi")
        let konumYazi = "Belirtilmedi";
        if (profil.il) {
            konumYazi = profil.il + " / " + profil.ilce;
        }

        // HAFTA 6: rozetler ve TÜBİTAK satırı
        let rozetler = "";
        let tubitakSatiri = "";
        if (profil.teknofest === "evet") {
            rozetler = rozetler + `<span class="basari-rozet rozet-teknofest">🏆 Teknofest: ${profil.teknofestDetay}</span>`;
        }
        if (profil.tubitak === "evet") {
            rozetler = rozetler + `<span class="basari-rozet rozet-tubitak">🔬 TÜBİTAK Projesi</span>`;
            tubitakSatiri = `<p><b>TÜBİTAK Projesi:</b> ${profil.tubitakDetay}</p>`;
        }

        let engelliYazi = "Hayır";
        if (profil.engelli === "evet") {
            rozetler = rozetler + `<span class="basari-rozet rozet-engelli">♿ Engelli kontenjanı ilanları açık</span>`;
            engelliYazi = "Evet";
        }

        sonucAlani.innerHTML = `
            <div class="ozet-kart">
                <h3>Aday Bilgileri Özeti:</h3>
                <div class="rozet-satiri">${rozetler}</div>
                <p><b>Bölüm:</b> ${profil.bolum}</p>
                <p><b>GANO:</b> ${profil.gano}</p>
                <p><b>İngilizce:</b> ${profil.ingilizce}</p>
                <p><b>Cinsiyet:</b> ${cinsiyetYazi}</p>
                <p><b>Konum:</b> ${konumYazi}</p>
                <p><b>İlgi Alanı:</b> ${profil.alan || "Yok"}</p>
                ${tubitakSatiri}
                <p><b>Engelli Durumu:</b> ${engelliYazi}</p>
                <p style="color: #10B981; font-weight: bold; margin-top: 8px;">✓ Bilgiler tarayıcıya kaydedildi. Sayfayı yenilesen de kaybolmaz.</p>
            </div>
        `;
    }

    if (profilFormu && sonucAlani) {

        // HAFTA 6: il / ilçe kutuları
        const ilSelect = document.getElementById("il");
        const ilceSelect = document.getElementById("ilce");
        illeriDoldur(ilSelect);
        ilceleriDoldur("", ilceSelect);

        // il değişince ilçe listesini yeniden doldur
        ilSelect.addEventListener("change", () => {
            ilceleriDoldur(ilSelect.value, ilceSelect);
        });

        // HAFTA 6: "Evet" seçiliyse detay kutusunu aç, "Hayır"sa kapat
        function acilirAlanlariAyarla() {
            const teknofest = document.querySelector('input[name="teknofest"]:checked').value;
            const tubitak = document.querySelector('input[name="tubitak"]:checked').value;

            if (teknofest === "evet") {
                document.getElementById("teknofestAlani").classList.remove("gizli");
            } else {
                document.getElementById("teknofestAlani").classList.add("gizli");
            }

            if (tubitak === "evet") {
                document.getElementById("tubitakAlani").classList.remove("gizli");
            } else {
                document.getElementById("tubitakAlani").classList.add("gizli");
            }
        }

        // Evet / Hayır kutularından herhangi birine tıklanınca kontrol et
        document.querySelectorAll(".acilir-soru").forEach((radio) => {
            radio.addEventListener("change", acilirAlanlariAyarla);
        });

        // SAYFA AÇILINCA kayıtlı profil var mı?
        const kayitliProfil = profiliOku();
        if (kayitliProfil !== null) {
            const profil = kayitliProfil;

            // form kutularını kayıtlı bilgilerle doldur
            document.getElementById("bolum").value = profil.bolum;
            document.getElementById("avg").value = profil.gano;
            document.getElementById("english_level").value = profil.ingilizce;
            document.getElementById("alan").value = profil.alan;
            if (profil.cinsiyet === "female") {
                document.querySelector('input[value="female"]').checked = true;
            }

            // HAFTA 6: yeni alanlar (eski kayıtlarda bu alanlar olmayabilir)
            if (profil.il) {
                ilSelect.value = profil.il;
                ilceleriDoldur(profil.il, ilceSelect);
                ilceSelect.value = profil.ilce;
            }
            if (profil.teknofest === "evet") {
                document.querySelector('input[name="teknofest"][value="evet"]').checked = true;
                document.getElementById("teknofestDetay").value = profil.teknofestDetay;
            }
            if (profil.tubitak === "evet") {
                document.querySelector('input[name="tubitak"][value="evet"]').checked = true;
                document.getElementById("tubitakDetay").value = profil.tubitakDetay;
            }
            if (profil.engelli === "evet") {
                document.querySelector('input[name="engelli"][value="evet"]').checked = true;
            }

            kartiGoster(profil);
        }

        // sayfa açılınca açılır alanlar doğru durumda başlasın
        acilirAlanlariAyarla();

        profilFormu.addEventListener("submit", (e) => {
            e.preventDefault();

            const bolumInput = document.getElementById("bolum");
            const ganoInput = document.getElementById("avg");
            const ingilizceSelect = document.getElementById("english_level");
            const teknofestInput = document.getElementById("teknofestDetay");
            const tubitakInput = document.getElementById("tubitakDetay");

            const bolum = bolumInput.value.trim();
            const gano = ganoInput.value.trim();
            const ganoSayi = parseFloat(gano);
            const ingilizce = ingilizceSelect.value;
            const alan = document.getElementById("alan").value.trim();
            const il = ilSelect.value;
            const ilce = ilceSelect.value;
            const teknofest = document.querySelector('input[name="teknofest"]:checked').value;
            const teknofestDetay = teknofestInput.value.trim();
            const tubitak = document.querySelector('input[name="tubitak"]:checked').value;
            const tubitakDetay = tubitakInput.value.trim();

            // her kutu için "hatalı mı?" sorusunun cevabı (true / false)
            const bolumHatali = bolum === "";
            const ganoHatali = gano === "" || isNaN(ganoSayi) || ganoSayi < 0 || ganoSayi > 4;
            const ingilizceHatali = ingilizce === "";
            const ilHatali = il === "";
            const ilceHatali = il !== "" && ilce === "";
            // HAFTA 6: "Evet" dediyse detay boş bırakılamaz
            const teknofestHatali = teknofest === "evet" && teknofestDetay === "";
            const tubitakHatali = tubitak === "evet" && tubitakDetay === "";

            hataKontrol(bolumInput, document.getElementById("bolumHata"), bolumHatali);
            hataKontrol(ganoInput, document.getElementById("avgHata"), ganoHatali);
            hataKontrol(ingilizceSelect, document.getElementById("ingilizceHata"), ingilizceHatali);
            hataKontrol(ilSelect, document.getElementById("ilHata"), ilHatali);
            hataKontrol(ilceSelect, document.getElementById("ilceHata"), ilceHatali);
            hataKontrol(teknofestInput, document.getElementById("teknofestHata"), teknofestHatali);
            hataKontrol(tubitakInput, document.getElementById("tubitakHata"), tubitakHatali);

            // herhangi biri hatalıysa KAYDETME
            if (bolumHatali || ganoHatali || ingilizceHatali || ilHatali || ilceHatali || teknofestHatali || tubitakHatali) {
                return;
            }

            const seciliCinsiyet = document.querySelector('input[name="gender"]:checked').value;
            const engelli = document.querySelector('input[name="engelli"]:checked').value;

            // HAFTA 6: profil nesnesine yeni alanlar eklendi
            const profil = {
                bolum: bolum,
                gano: ganoSayi,
                ingilizce: ingilizce,
                cinsiyet: seciliCinsiyet,
                alan: alan,
                il: il,
                ilce: ilce,
                teknofest: teknofest,
                teknofestDetay: teknofestDetay,
                tubitak: tubitak,
                tubitakDetay: tubitakDetay,
                engelli: engelli          // "evet" ise ilanlar sayfası değişecek
            };

            localStorage.setItem("profil", JSON.stringify(profil));

            kartiGoster(profil);

            sonucAlani.scrollIntoView({ behavior: "smooth" });
        });

        const silDugmesi = document.getElementById("profilSil");
        silDugmesi.addEventListener("click", () => {
            localStorage.removeItem("profil"); // kaydı sil
            profilFormu.reset();               // form kutularını boşalt
            sonucAlani.innerHTML = "";         // kartı kaldır
            ilceleriDoldur("", ilceSelect);    // HAFTA 6: ilçeyi sıfırla
            acilirAlanlariAyarla();            // HAFTA 6: açılır alanları kapat
        });
    }




    // ===========================================================
    // HAFTA 6: internships.html - DİNAMİK İLAN TABLOSU (CRUD)
    // ===========================================================
    const ilanGovdesi = document.getElementById("ilan-govdesi");

    if (ilanGovdesi) {

        // ---------- VERİ: başlangıç ilanları ----------
        // Her ilan bir NESNE, hepsi bir DİZİ içinde.
        // engelliKontenjan : engelli adaylara ayrılan yer sayısı
        // engelliOzel      : true ise sadece engelli adaylara özel listede görünür
        // kullanici        : true ise ilanı kullanıcı eklemiş, SİLİNEBİLİR
        // takipte / durum  : takip ediliyor mu, başvuru hangi aşamada
        const varsayilanIlanlar = [
            // --- standart savunma sanayii ve teknoloji ilanları ---
            { id: "stm", sirket: "STM", tur: "Aday Mühendislik", alan: "Siber Güvenlik", il: "Ankara", ilce: "Çankaya", calisma: "Yerinde", kontenjan: 250, basvuru: 97, gano: 2.50, dil: "B2", engelliKontenjan: 0, engelliOzel: false, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "turksat", sirket: "Türksat", tur: "Staj", alan: "Elektronik Haberleşme", il: "Ankara", ilce: "Gölbaşı", calisma: "Yerinde", kontenjan: 180, basvuru: 45, gano: 2.30, dil: "B1", engelliKontenjan: 0, engelliOzel: false, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "tusas", sirket: "TUSAŞ / TAI", tur: "Staj", alan: "Sistem Entegrasyonu", il: "Ankara", ilce: "Sincan", calisma: "Yerinde", kontenjan: 340, basvuru: 190, gano: 2.80, dil: "B2", engelliKontenjan: 0, engelliOzel: false, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "aselsan", sirket: "ASELSAN", tur: "Yarı Zamanlı", alan: "Sistem Mühendisliği", il: "Ankara", ilce: "Yenimahalle", calisma: "Yerinde", kontenjan: 140, basvuru: 35, gano: 3.00, dil: "C1", engelliKontenjan: 0, engelliOzel: false, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "roketsan", sirket: "ROKETSAN", tur: "Staj", alan: "Mekanik Tasarım", il: "Ankara", ilce: "Etimesgut", calisma: "Yerinde", kontenjan: 120, basvuru: 64, gano: 2.75, dil: "B2", engelliKontenjan: 0, engelliOzel: false, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "baykar", sirket: "Baykar", tur: "Staj", alan: "Gömülü Yazılım", il: "İstanbul", ilce: "Başakşehir", calisma: "Yerinde", kontenjan: 200, basvuru: 230, gano: 3.00, dil: "B2", engelliKontenjan: 0, engelliOzel: false, kullanici: false, takipte: false, durum: "Beklemede" },

            // --- engelli adaylara özel / erişilebilir ilanlar ---
            { id: "havelsan", sirket: "HAVELSAN", tur: "Uzaktan Staj", alan: "Yazılım Geliştirme", il: "Ankara", ilce: "Çankaya", calisma: "Uzaktan", kontenjan: 60, basvuru: 18, gano: 2.30, dil: "B1", engelliKontenjan: 20, engelliOzel: true, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "aselsan-erisilebilir", sirket: "ASELSAN", tur: "Engelli Kontenjanlı Staj", alan: "Test ve Doğrulama", il: "Ankara", ilce: "Yenimahalle", calisma: "Hibrit", kontenjan: 40, basvuru: 12, gano: 2.50, dil: "B1", engelliKontenjan: 15, engelliOzel: true, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "turktelekom", sirket: "Türk Telekom", tur: "Engelsiz Staj", alan: "Veri Analitiği", il: "İstanbul", ilce: "Ataşehir", calisma: "Uzaktan", kontenjan: 50, basvuru: 22, gano: 2.20, dil: "B1", engelliKontenjan: 25, engelliOzel: true, kullanici: false, takipte: false, durum: "Beklemede" },
            { id: "bilgem", sirket: "TÜBİTAK BİLGEM", tur: "Uzaktan Staj", alan: "Yapay Zekâ", il: "Kocaeli", ilce: "Gebze", calisma: "Uzaktan", kontenjan: 30, basvuru: 9, gano: 2.70, dil: "B2", engelliKontenjan: 10, engelliOzel: true, kullanici: false, takipte: false, durum: "Beklemede" }
        ];

        // takip edilen bir ilan için seçilebilecek durumlar
        const durumSecenekleri = ["Beklemede", "Başvuruldu", "Mülakat Aşamasında", "Kabul Edildi", "Reddedildi"];

        // her durumun rengini veren CSS sınıfı (dilPuani fonksiyonuyla aynı mantık)
        function durumSinifi(durum) {
            if (durum === "Başvuruldu") {
                return "durum-basvuruldu";
            } else if (durum === "Mülakat Aşamasında") {
                return "durum-mulakat";
            } else if (durum === "Kabul Edildi") {
                return "durum-kabul";
            } else if (durum === "Reddedildi") {
                return "durum-red";
            } else {
                return "durum-beklemede";
            }
        }


        // ---------- localStorage'dan OKU ----------
        // kayıt varsa onu kullan, yoksa başlangıç listesiyle başla
        let ilanlar = varsayilanIlanlar;
        const kayitliIlanlar = localStorage.getItem("ilanlar");
        if (kayitliIlanlar !== null) {
            ilanlar = JSON.parse(kayitliIlanlar);
        } else {
            // ilk açılışta Hafta 5'te takip edilen ilanlar ("takipler") kaybolmasın
            const eskiTakipler = localStorage.getItem("takipler");
            if (eskiTakipler !== null) {
                const eskiListe = JSON.parse(eskiTakipler);
                ilanlar.forEach((ilan) => {
                    if (eskiListe.includes(ilan.id)) {
                        ilan.takipte = true;
                    }
                });
            }
        }

        // diziyi metne çevirip kaydeder (her değişiklikten sonra çağırıyoruz)
        function kaydet() {
            localStorage.setItem("ilanlar", JSON.stringify(ilanlar));
        }


        // ---------- PROFİL ve ENGELLİ MODU ----------
        const profil = profiliOku();
        let engelliModu = false;
        if (profil !== null && profil.engelli === "evet") {
            engelliModu = true;
            // bilgilendirme bandını göster, başlığı değiştir
            document.getElementById("engelli-bandi").classList.remove("gizli");
            document.getElementById("liste-basligi").textContent = "Engelli Adaylara Özel ve Erişilebilir İlanlar";
        }

        // bu ilan şu anki listede gösterilmeli mi?
        function ilanGosterilsinMi(ilan) {
            if (engelliModu) {
                // engelli kontenjanı olan VEYA uzaktan çalışılabilen ilanlar
                return ilan.engelliKontenjan > 0 || ilan.calisma === "Uzaktan";
            } else {
                // standart listede engelliye özel açılmış ilanlar gösterilmez
                return ilan.engelliOzel === false;
            }
        }


        // ===========================================================
        // HAFTA 7: ARAMA, FİLTRELEME, SIRALAMA ve EŞLEŞME SKORU
        // Mantık: ilanlar dizisi -> önce süz (filtre) -> sonra sırala -> en son tabloya çiz
        // Asıl "ilanlar" dizisini bozmuyoruz, gösterilecekleri yeni bir diziye koyuyoruz
        
        // filtre kutularını bir kere bulup değişkene alıyorum
        const aramaKutusu = document.getElementById("arama");
        const filtreIl = document.getElementById("filtre-il");
        const filtreCalisma = document.getElementById("filtre-calisma");
        const siralamaSec = document.getElementById("siralama");
        const sadeceUygunKutusu = document.getElementById("sadece-uygun");
        const temizleDugmesi = document.getElementById("filtre-temizle");
        const sonucSayaci = document.getElementById("sonuc-sayaci");

        // HAFTA 7: il filtresi için Hafta 6'daki illeriDoldur fonksiyonunu tekrar kullandım
        illeriDoldur(filtreIl);
        filtreIl.options[0].textContent = "Tüm iller"; // ilk seçeneğin yazısını değiştirdim

        // profil yoksa skor hesaplanamaz, o yüzden "sadece bana uygun" kutucuğunu kapatıyoruz
        if (profil === null) {
            sadeceUygunKutusu.disabled = true;
            sadeceUygunKutusu.parentElement.classList.add("pasif");
            sadeceUygunKutusu.parentElement.title = "Önce Bilgilerinizi Girin sayfasından profil oluştur";
        }


        // ---------- HAFTA 7: filtreleri localStorage'a kaydet / geri yükle ----------
        // Hafta 5'teki gibi: nesne -> JSON.stringify -> localStorage
        function filtreleriKaydet() {
            const filtreler = {
                arama: aramaKutusu.value,
                il: filtreIl.value,
                calisma: filtreCalisma.value,
                siralama: siralamaSec.value,
                sadeceUygun: sadeceUygunKutusu.checked
            };
            localStorage.setItem("filtreler", JSON.stringify(filtreler));
        }

        function filtreleriYukle() {
            const kayitliMetin = localStorage.getItem("filtreler");
            if (kayitliMetin === null) {
                return; // daha önce filtre seçilmemiş
            }
            const filtreler = JSON.parse(kayitliMetin);
            aramaKutusu.value = filtreler.arama;
            filtreIl.value = filtreler.il;
            filtreCalisma.value = filtreler.calisma;
            siralamaSec.value = filtreler.siralama;
            if (profil !== null) {
                sadeceUygunKutusu.checked = filtreler.sadeceUygun;
            }
        }

        filtreleriYukle(); // sayfa açılınca eski filtreler geri gelsin


        // ---------- HAFTA 7: EŞLEŞME SKORU (yüzde kaç uygunum?) ----------
        // Puan tablosu (toplam 100):
        //   GANO şartı      -> 40 puan (tutmuyorsa fark kadar puan kırılıyor)
        //   İngilizce şartı -> 30 puan (1 seviye eksikse 15, daha fazlaysa 0)
        //   İlgi alanı      -> 20 puan (profildeki ilgi alanı kelimesi ilanın alanında geçiyorsa)
        //   Konum           -> 10 puan (aynı ildeysem ya da ilan uzaktansa)
        //   Bonus           -> Teknofest derecesi +5, TÜBİTAK projesi +5 (Hafta 6 alanları)
        // Sonuç hem skoru hem de eksikleri döndürüyor, o yüzden nesne döndürdüm
        function eslesmeSkoru(ilan) {
            let skor = 0;
            const eksikler = []; // tabloda skorun altında yazacak

            // 1) GANO (40 puan)
            let ganoTuttu = true;
            if (profil.gano >= ilan.gano) {
                skor = skor + 40;
            } else {
                ganoTuttu = false;
                const fark = ilan.gano - profil.gano;   // örn: 3.00 - 2.80 = 0.20
                let ganoPuani = 40 - fark * 100;        // her 0.10 eksik için 10 puan kırılıyor
                if (ganoPuani < 0) {
                    ganoPuani = 0;
                }
                skor = skor + ganoPuani;
                eksikler.push("GANO düşük");
            }

            // 2) İngilizce (30 puan) - dilPuani fonksiyonu Hafta 5'ten
            let dilTuttu = true;
            const dilFarki = dilPuani(ilan.dil) - dilPuani(profil.ingilizce);
            if (dilFarki <= 0) {
                skor = skor + 30;
            } else if (dilFarki === 1) {
                dilTuttu = false;
                skor = skor + 15;
                eksikler.push("İngilizce 1 seviye eksik");
            } else {
                dilTuttu = false;
                eksikler.push("İngilizce yetersiz");
            }

            // 3) İlgi alanı (20 puan)
            // "Otonom sistemler, web geliştirme" -> kelimelere bölüp tek tek ilanın alanında arıyorum
            if (profil.alan) {
                const kelimeler = profil.alan.toLocaleLowerCase("tr").split(/[\s,]+/); // boşluk ve virgülden böl
                const ilanAlani = ilan.alan.toLocaleLowerCase("tr");
                let ilgiTuttu = false;
                kelimeler.forEach((kelime) => {
                    // "ve", "vb" gibi kısa kelimeleri saymayalım diye en az 4 harf
                    if (kelime.length >= 4 && ilanAlani.includes(kelime)) {
                        ilgiTuttu = true;
                    }
                });
                if (ilgiTuttu) {
                    skor = skor + 20;
                }
            }

            // 4) Konum (10 puan)
            if (ilan.calisma === "Uzaktan" || profil.il === ilan.il) {
                skor = skor + 10;
            }

            // 5) Bonus: Teknofest ve TÜBİTAK
            if (profil.teknofest === "evet") {
                skor = skor + 5;
            }
            if (profil.tubitak === "evet") {
                skor = skor + 5;
            }

            // zorunlu şartlardan biri tutmuyorsa yeşil olmasın, en fazla %79 (sarı) olsun
            if ((!ganoTuttu || !dilTuttu) && skor > 79) {
                skor = 79;
            }
            if (skor > 100) {
                skor = 100;
            }

            return { skor: Math.round(skor), eksikler: eksikler };
        }

        // skora göre rozet rengi: 80+ yeşil, 50-79 sarı, altı kırmızı
        function skorSinifi(skor) {
            if (skor >= 80) {
                return "skor-yuksek";
            } else if (skor >= 50) {
                return "skor-orta";
            } else {
                return "skor-dusuk";
            }
        }


        // ---------- HAFTA 7: aranan kelimeyi sarı ile işaretle ----------
        // "Yazılım Geliştirme" içinde "yazı" aranırsa -> "<mark>Yazı</mark>lım Geliştirme"
        function vurgula(metin, aranan) {
            if (aranan === "") {
                return metin;
            }
            const kucukMetin = metin.toLocaleLowerCase("tr"); // Türkçe İ/ı harfleri doğru küçülsün diye "tr"
            const yer = kucukMetin.indexOf(aranan);
            if (yer === -1) {
                return metin; // bulunamadı, olduğu gibi bırak
            }
            // metni 3 parçaya bölüyorum: öncesi + bulunan kısım + sonrası
            const oncesi = metin.slice(0, yer);
            const bulunan = metin.slice(yer, yer + aranan.length);
            const sonrasi = metin.slice(yer + aranan.length);
            return oncesi + '<mark class="vurgu">' + bulunan + "</mark>" + sonrasi;
        }


        // ---------- HAFTA 7: bu ilan filtrelerden geçiyor mu? ----------
        function filtredenGeciyorMu(ilan, aranan) {
            // arama: şirket, tür, alan, il ve ilçenin hepsinde arıyorum
            if (aranan !== "") {
                const ilanMetni = (ilan.sirket + " " + ilan.tur + " " + ilan.alan + " " + ilan.il + " " + ilan.ilce).toLocaleLowerCase("tr");
                if (!ilanMetni.includes(aranan)) {
                    return false;
                }
            }
            // il filtresi ("" = tüm iller)
            if (filtreIl.value !== "" && ilan.il !== filtreIl.value) {
                return false;
            }
            // çalışma şekli filtresi ("" = tümü)
            if (filtreCalisma.value !== "" && ilan.calisma !== filtreCalisma.value) {
                return false;
            }
            // sadece bana uygun olanlar (%80 ve üstü)
            if (sadeceUygunKutusu.checked && profil !== null) {
                if (eslesmeSkoru(ilan).skor < 80) {
                    return false;
                }
            }
            return true;
        }


        // ---------- HAFTA 7: SIRALAMA ----------
        // sort() içindeki fonksiyon negatif dönerse a öne, pozitif dönerse b öne geçer
        function siralamaYap(liste) {
            const secim = siralamaSec.value;
            if (secim === "skor" && profil !== null) {
                liste.sort((a, b) => eslesmeSkoru(b).skor - eslesmeSkoru(a).skor); // büyükten küçüğe
            } else if (secim === "kontenjan") {
                liste.sort((a, b) => b.kontenjan - a.kontenjan);                   // büyükten küçüğe
            } else if (secim === "basvuru") {
                liste.sort((a, b) => a.basvuru - b.basvuru);                       // küçükten büyüğe
            }
            // "varsayilan" ise hiç dokunmuyoruz, dizideki sırayla kalıyor
        }


        // ---------- READ: ilan tablosunu çiz ----------
        // HAFTA 7: artık önce süzüp sıralıyor, sonra çiziyor
        function ilanTablosunuCiz() {
            ilanGovdesi.innerHTML = ""; // önce tabloyu boşalt, sonra baştan doldur

            // aranan kelimeyi küçük harfe çevir ki "ASELSAN" ile "aselsan" aynı sayılsın
            const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

            // 1) SÜZ: listede olması gerekenleri yeni bir diziye koy
            const gosterilecekler = [];
            let listedekiToplam = 0; // filtreden önce kaç ilan vardı (engelli moduna göre)
            ilanlar.forEach((ilan) => {
                if (!ilanGosterilsinMi(ilan)) {
                    return; // engelli moduna göre bu ilan zaten bu listede yok
                }
                listedekiToplam = listedekiToplam + 1;
                if (filtredenGeciyorMu(ilan, aranan)) {
                    gosterilecekler.push(ilan);
                }
            });

            // 2) SIRALA
            siralamaYap(gosterilecekler);

            // 3) ÇİZ
            let uygunSayisi = 0;

            gosterilecekler.forEach((ilan) => {

                // HAFTA 7: eski "✓ Sana uygun / ✗ yetersiz" yerine yüzdelik skor
                let skorYazi = "";
                if (profil !== null) {
                    const sonuc = eslesmeSkoru(ilan);
                    skorYazi = `<span class="skor-rozet ${skorSinifi(sonuc.skor)}">%${sonuc.skor} Uygun</span>`;
                    if (sonuc.eksikler.length > 0) {
                        skorYazi = skorYazi + `<span class="skor-neden">✗ ${sonuc.eksikler.join(", ")}</span>`;
                    }
                    if (sonuc.skor >= 80) {
                        uygunSayisi = uygunSayisi + 1;
                    }
                }

                // küçük etiketler
                let etiketler = "";
                if (ilan.engelliKontenjan > 0) {
                    etiketler = etiketler + `<span class="mini-etiket etiket-engelli">♿ ${ilan.engelliKontenjan} kontenjan</span>`;
                }
                if (ilan.calisma !== "Yerinde") {
                    etiketler = etiketler + `<span class="mini-etiket etiket-uzaktan">${ilan.calisma}</span>`;
                }
                if (ilan.kullanici) {
                    etiketler = etiketler + '<span class="mini-etiket etiket-yeni">Benim eklediğim</span>';
                }

                // takip düğmesinin yazısı ve rengi
                let takipYazi = "+ Takip Et";
                let takipSinif = "btn-takip";
                if (ilan.takipte) {
                    takipYazi = "✓ Takip Ediliyor";
                    takipSinif = "btn-takip takipte";
                }

                // sil düğmesi sadece kullanıcının eklediği ilanlarda
                let silDugmesi = "";
                if (ilan.kullanici) {
                    silDugmesi = '<button type="button" class="btn-sil">🗑 Sil</button>';
                }

                const satir = document.createElement("tr"); // yeni boş bir <tr> oluştur
                // HAFTA 7: şirket, alan ve il yazılarını vurgula() fonksiyonundan geçiriyorum
                satir.innerHTML = `
                    <td><strong>${vurgula(ilan.sirket, aranan)}</strong> [${ilan.tur}]<br>${etiketler}</td>
                    <td>${vurgula(ilan.alan, aranan)}</td>
                    <td>${vurgula(ilan.il, aranan)}<span class="ilce-yazi">${vurgula(ilan.ilce, aranan)}</span></td>
                    <td><span class="rozet">${ilan.kontenjan}</span></td>
                    <td>${ilan.basvuru}</td>
                    <td><span class="sart">GANO ${ilan.gano}+ · ${ilan.dil}</span>${skorYazi}</td>
                    <td class="islem-hucre">
                        <button type="button" class="${takipSinif}">${takipYazi}</button>
                        ${silDugmesi}
                    </td>
                `;

                // satırın içindeki düğmeleri bulup olay ekliyoruz
                satir.querySelector(".btn-takip").addEventListener("click", () => {
                    takipDegistir(ilan);
                });
                if (ilan.kullanici) {
                    satir.querySelector(".btn-sil").addEventListener("click", () => {
                        ilanSil(ilan);
                    });
                }

                ilanGovdesi.appendChild(satir); // satırı tablonun sonuna ekle
            });

            // HAFTA 7: hiç sonuç yoksa boş satır göster
            if (gosterilecekler.length === 0) {
                ilanGovdesi.innerHTML = '<tr><td colspan="7" class="bos-satir">Aramana uygun ilan yok. Filtreleri değiştirmeyi ya da temizlemeyi dene.</td></tr>';
            }

            // HAFTA 7: sonuç sayacı
            sonucSayaci.textContent = listedekiToplam + " ilandan " + gosterilecekler.length + " tanesi gösteriliyor";

            // sayfanın üstündeki uygunluk özeti (Hafta 5, Hafta 7'de skora göre güncellendi)
            const uygunlukKutusu = document.getElementById("uygunluk-ozeti");
            if (profil === null) {
                uygunlukKutusu.innerHTML = 'Hangi ilanlara uygun olduğunu görmek için önce <a href="info.html">bilgilerini gir</a>.';
            } else {
                uygunlukKutusu.textContent = "Profilin: GANO " + profil.gano + ", İngilizce " + profil.ingilizce +
                    ". Listelenen " + gosterilecekler.length + " ilandan " + uygunSayisi + " tanesi %80 ve üzeri eşleşiyor.";
            }
        }

        // ---------- READ + UPDATE: takip tablosunu çiz ----------
        const takipGovdesi = document.getElementById("takip-govdesi");

        function takipTablosunuCiz() {
            takipGovdesi.innerHTML = "";
            let takipSayisi = 0;

            ilanlar.forEach((ilan) => {
                if (!ilan.takipte) {
                    return; // takip edilmiyorsa atla
                }
                takipSayisi = takipSayisi + 1;

                // select menüsünün seçeneklerini diziden üret, mevcut durum seçili gelsin
                let secenekler = "";
                durumSecenekleri.forEach((d) => {
                    if (d === ilan.durum) {
                        secenekler = secenekler + `<option selected>${d}</option>`;
                    } else {
                        secenekler = secenekler + `<option>${d}</option>`;
                    }
                });

                const satir = document.createElement("tr");
                satir.innerHTML = `
                    <td><strong>${ilan.sirket}</strong><span class="ilce-yazi">${ilan.alan}</span></td>
                    <td><span class="durum-pill">${ilan.durum}</span></td>
                    <td><select class="durum-sec">${secenekler}</select></td>
                    <td><button type="button" class="btn-cikar">✕ Takipten Çıkar</button></td>
                `;

                // durum etiketine rengini veren CSS sınıfını ekle
                satir.querySelector(".durum-pill").classList.add(durumSinifi(ilan.durum));

                // UPDATE: durum değişince nesneyi güncelle, kaydet, yeniden çiz
                const durumSec = satir.querySelector(".durum-sec");
                durumSec.addEventListener("change", () => {
                    ilan.durum = durumSec.value;
                    kaydet();
                    takipTablosunuCiz();
                });

                // takipten çıkar
                satir.querySelector(".btn-cikar").addEventListener("click", () => {
                    takipDegistir(ilan);
                });

                takipGovdesi.appendChild(satir);
            });

            if (takipSayisi === 0) {
                takipGovdesi.innerHTML = '<tr><td colspan="4" class="bos-satir">Henüz takip ettiğin ilan yok.</td></tr>';
            }

            // üstteki sayaç
            document.getElementById("takip-sayisi").textContent = takipSayisi;
        }

        // iki tabloyu birlikte yeniler
        function tablolariCiz() {
            ilanTablosunuCiz();
            takipTablosunuCiz();
        }


        // ---------- UPDATE: takip et / takipten çıkar ----------
        function takipDegistir(ilan) {
            if (ilan.takipte) {
                ilan.takipte = false;
            } else {
                ilan.takipte = true;
                ilan.durum = "Beklemede"; // yeni takip "Beklemede" başlar
            }
            kaydet();
            tablolariCiz();
        }


        // ---------- DELETE: kullanıcının eklediği ilanı sil ----------
        function ilanSil(silinecek) {
            // confirm -> "Tamam / İptal" kutusu açar, Tamam'a basılırsa true döner
            if (!confirm(silinecek.sirket + " ilanı silinsin mi?")) {
                return;
            }
            // silinecek ilan HARİÇ hepsini yeni bir diziye koy
            const yeniListe = [];
            ilanlar.forEach((ilan) => {
                if (ilan.id !== silinecek.id) {
                    yeniListe.push(ilan);
                }
            });
            ilanlar = yeniListe;
            kaydet();
            tablolariCiz();
        }


        // ---------- CREATE: yeni ilan ekleme paneli ----------
        const panelDugmesi = document.getElementById("panel-ac");
        const eklePaneli = document.getElementById("ekle-paneli");
        const ilanFormu = document.getElementById("ilanFormu");
        const yeniIl = document.getElementById("yeni-il");
        const yeniIlce = document.getElementById("yeni-ilce");

        illeriDoldur(yeniIl);
        ilceleriDoldur("", yeniIlce);
        yeniIl.addEventListener("change", () => {
            ilceleriDoldur(yeniIl.value, yeniIlce);
        });

        // açılır-kapanır panel (karanlık moddaki toggle mantığının aynısı)
        panelDugmesi.addEventListener("click", () => {
            eklePaneli.classList.toggle("gizli");
            if (eklePaneli.classList.contains("gizli")) {
                panelDugmesi.textContent = "+ Yeni İlan / Başvuru Ekle";
            } else {
                panelDugmesi.textContent = "− Paneli Kapat";
            }
        });

        ilanFormu.addEventListener("submit", (e) => {
            e.preventDefault();

            const sirketInput = document.getElementById("yeni-sirket");
            const alanInput = document.getElementById("yeni-alan");
            const kontenjanInput = document.getElementById("yeni-kontenjan");
            const ganoInput = document.getElementById("yeni-gano");
            const dilSelect = document.getElementById("yeni-dil");
            const engelliInput = document.getElementById("yeni-engelli");

            const sirket = sirketInput.value.trim();
            const alan = alanInput.value.trim();
            const kontenjan = Number(kontenjanInput.value);
            const gano = Number(ganoInput.value);
            const dil = dilSelect.value;
            const engelliKontenjan = Number(engelliInput.value); // boşsa 0 olur

            // Hafta 4 doğrulama mantığı
            const sirketHatali = sirket === "";
            const alanHatali = alan === "";
            const konumHatali = yeniIl.value === "" || yeniIlce.value === "";
            const kontenjanHatali = kontenjanInput.value === "" || kontenjan < 1;
            const ganoHatali = ganoInput.value === "" || gano < 0 || gano > 4;
            const dilHatali = dil === "";
            const engelliHatali = engelliKontenjan < 0 || engelliKontenjan > kontenjan;

            hataKontrol(sirketInput, document.getElementById("yeniSirketHata"), sirketHatali);
            hataKontrol(alanInput, document.getElementById("yeniAlanHata"), alanHatali);
            hataKontrol(yeniIl, document.getElementById("yeniIlHata"), konumHatali);
            hataKontrol(kontenjanInput, document.getElementById("yeniKontenjanHata"), kontenjanHatali);
            hataKontrol(ganoInput, document.getElementById("yeniGanoHata"), ganoHatali);
            hataKontrol(dilSelect, document.getElementById("yeniDilHata"), dilHatali);
            hataKontrol(engelliInput, document.getElementById("yeniEngelliHata"), engelliHatali);

            if (sirketHatali || alanHatali || konumHatali || kontenjanHatali || ganoHatali || dilHatali || engelliHatali) {
                return;
            }

            // yeni ilan nesnesi. id benzersiz olsun diye o anki zamanı (milisaniye) kullanıyoruz
            const yeniIlan = {
                id: "ilan-" + Date.now(),
                sirket: sirket,
                tur: document.getElementById("yeni-tur").value,
                alan: alan,
                il: yeniIl.value,
                ilce: yeniIlce.value,
                calisma: document.getElementById("yeni-calisma").value,
                kontenjan: kontenjan,
                basvuru: 0,
                gano: gano,
                dil: dil,
                engelliKontenjan: engelliKontenjan,
                engelliOzel: false,
                kullanici: true,
                takipte: true,          // eklediğim ilanı direkt takibe al
                durum: "Başvuruldu"
            };

            ilanlar.push(yeniIlan); // CREATE: diziye ekle
            kaydet();
            tablolariCiz();

            // formu temizle ve kullanıcıya haber ver
            ilanFormu.reset();
            ilceleriDoldur("", yeniIlce);
            const bildirim = document.getElementById("ekle-bildirim");
            bildirim.textContent = "✓ " + sirket + " ilanı eklendi ve takip listene alındı.";
            bildirim.classList.remove("gizli");
        });


        // ---------- HAFTA 7: filtre olayları ----------
        // arama kutusuna her harf yazıldığında ("input" olayı) tablo anında süzülür
        aramaKutusu.addEventListener("input", () => {
            filtreleriKaydet();
            ilanTablosunuCiz();
        });

        // açılır menüler ve checkbox değişince ("change" olayı)
        filtreIl.addEventListener("change", () => {
            filtreleriKaydet();
            ilanTablosunuCiz();
        });
        filtreCalisma.addEventListener("change", () => {
            filtreleriKaydet();
            ilanTablosunuCiz();
        });
        siralamaSec.addEventListener("change", () => {
            filtreleriKaydet();
            ilanTablosunuCiz();
        });
        sadeceUygunKutusu.addEventListener("change", () => {
            filtreleriKaydet();
            ilanTablosunuCiz();
        });

        // filtreleri temizle: hepsini başa döndür, kaydı sil, tabloyu yeniden çiz
        temizleDugmesi.addEventListener("click", () => {
            aramaKutusu.value = "";
            filtreIl.value = "";
            filtreCalisma.value = "";
            siralamaSec.value = "varsayilan";
            sadeceUygunKutusu.checked = false;
            localStorage.removeItem("filtreler");
            ilanTablosunuCiz();
            aramaKutusu.focus(); // imleç arama kutusuna geçsin
        });


        // sayfa açılınca tabloları ilk kez çiz
        tablolariCiz();
    }

});
