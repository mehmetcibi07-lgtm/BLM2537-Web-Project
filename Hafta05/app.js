document.addEventListener("DOMContentLoaded", () => {
    // kodlar bu parantez içinde çalışıyor

    // "addEventListener"
    //olay gerçekleştiğinde haberini ver, parantez içindeki işleri yap"

    // "DOMContentLoaded"
    // sayfadaki html itemlerini (başlıklar, formlar, tablolar)
    //tarayıcı okuyup yüklediğinde tetiklemesidir


    // ===========================================================
    // HAFTA 5: localStorage ve JSON
    // localStorage = tarayıcıdaki kalıcı kutu. Sayfa yenilense de silinmez.
    //   localStorage.setItem("anahtar", "değer")  -> kaydet
    //   localStorage.getItem("anahtar")           -> oku (yoksa null)
    //   localStorage.removeItem("anahtar")        -> sil
    // localStorage SADECE METİN saklar. Nesneyi saklamak için:
    //   JSON.stringify(nesne)  -> nesneyi metne çevirir (kaydederken)
    //   JSON.parse(metin)      -> metni nesneye çevirir (okurken)
    // ===========================================================




    //KARANLIK MOD
    const temaDugmesi = document.getElementById("tema");


    if (localStorage.getItem("tema") === "karanlik") {
        document.body.classList.add("karanlik");
    }

    // düğmenin yazısını o anki temaya göre ayarlayan fonksiyon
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

            // tercihi kaydet. Bu düz bir metin olduğu için JSON'a gerek yok
            if (document.body.classList.contains("karanlik")) {
                localStorage.setItem("tema", "karanlik");
            } else {
                localStorage.setItem("tema", "aydinlik");
            }
        });
    }




    // main.html'de saate göre selamlama
    const selamlamaKutusu = document.getElementById("karsilama-mesaji");
    // bilgisayarın hafızasında "const" ile bir kutu açtım ve adını selamlamaKutusu koydum
    //document.getEle... ile (id="karsilama-mesaji") yazan elemanı getirir
    if (selamlamaKutusu) {
        //şu anda bulunulan sayfada "selamlamaKutusu" varsa çalış yoksa geç anlamına gellir
        const saat = new Date().getHours();
        // pc'nin o anki saatini alır ve işlemlere başlar
        let mesaj = "Hoş Geldiniz!";
        if (saat >= 6 && saat < 12) {
            mesaj = "Günaydın! Kariyerine güçlü bir stajla başla.";
        } else if (saat >= 12 && saat < 18) {
            mesaj = "Tünaydın! Güncel staj fırsatlarını kaçırma.";
        } else {
            mesaj = "İyi akşamlar! Geleceğin için yeni ilanları incele.";
        }

        // HAFTA 5: kayıtlı profil varsa kişiye özel selamla
        const kayitliMetin = localStorage.getItem("profil");
        if (kayitliMetin !== null) {
            const profil = JSON.parse(kayitliMetin); // metin -> nesne
            mesaj = mesaj + " Tekrar hoş geldin, " + profil.bolum + " adayı!";
        }

        selamlamaKutusu.textContent = mesaj;
        // DOM manipülasyonu burada. Bu if else bloğundan bir mesaj çıktısı olursa
        //onu yazdırır
    }


    // info.html'de DOM manipülasyanu ile kart oluştur
    const profilFormu = document.getElementById("notFormu");
    const sonucAlani = document.getElementById("profil-ozet-alani");
    // Sayfadaki notFormu ve sonuç kartını basacağımız boş alanı
    // profil-ozet-alani hafızaya alıyoruz.

    // HAFTA 5: kartı çizen kodu fonksiyona aldık, çünkü artık iki yerde
    // kullanıyoruz: form gönderilince VE sayfa açılınca (kayıt varsa)
    function kartiGoster(profil) {
        let cinsiyetYazi = "Erkek";
        if (profil.cinsiyet === "female") {
            cinsiyetYazi = "Kadın";
        }

        sonucAlani.innerHTML = `
            <div class="ozet-kart">
                <h3>Aday Bilgileri Özeti:</h3>
                <p><b>Bölüm:</b> ${profil.bolum}</p>
                <p><b>GANO:</b> ${profil.gano}</p>
                <p><b>İngilizce:</b> ${profil.ingilizce}</p>
                <p><b>Cinsiyet:</b> ${cinsiyetYazi}</p>
                <p><b>İlgi Alanı:</b> ${profil.alan || "Yok"}</p>
                <p style="color: #10B981; font-weight: bold; margin-top: 8px;">✓ Bilgiler tarayıcıya kaydedildi. Sayfayı yenilesen de kaybolmaz.</p>
            </div>
        `;
    }

    if (profilFormu && sonucAlani) {

        // HAFTA 5: SAYFA AÇILINCA kayıtlı profil var mı?
        const kayitliMetin = localStorage.getItem("profil");
        if (kayitliMetin !== null) {
            const profil = JSON.parse(kayitliMetin);

            // form kutularını kayıtlı bilgilerle doldur
            document.getElementById("bolum").value = profil.bolum;
            document.getElementById("avg").value = profil.gano;
            document.getElementById("english_level").value = profil.ingilizce;
            document.getElementById("alan").value = profil.alan;
            if (profil.cinsiyet === "female") {
                document.querySelector('input[value="female"]').checked = true;
            } else {
                document.querySelector('input[value="male"]').checked = true;
            }

            kartiGoster(profil);
        }

        profilFormu.addEventListener("submit", (e) => {
            // Sayfanın yenilenmesini engeller (normalde yenilenir)
            // "submit" kodu Bilgileri Kaydet butonuna tıkladığı an olan olaydır
            e.preventDefault();

                    // 1
            const bolumInput = document.getElementById("bolum");
            const ganoInput = document.getElementById("avg");
            const ingilizceSelect = document.getElementById("english_level");
            const alan = document.getElementById("alan").value.trim();

            const bolumHata = document.getElementById("bolumHata");
            const avgHata = document.getElementById("avgHata");
            const ingilizceHata = document.getElementById("ingilizceHata");
                    // 2
            let formGecerli = true;
                    // 3
            const bolum = bolumInput.value.trim();
            if (bolum === "") {
                bolumInput.classList.add("hata");
                bolumHata.classList.remove("gizli");
                formGecerli = false;
            } else {
                bolumInput.classList.remove("hata");
                bolumHata.classList.add("gizli");
            }
                    // 4
            const gano = ganoInput.value.trim();
            const ganoSayi = parseFloat(gano);
            if (gano === "" || isNaN(ganoSayi) || ganoSayi < 0 || ganoSayi > 4) {
                ganoInput.classList.add("hata");
                avgHata.classList.remove("gizli");
                formGecerli = false;
            } else {
                ganoInput.classList.remove("hata");
                avgHata.classList.add("gizli");
            }
                    // 5
            const ingilizce = ingilizceSelect.value;
            if (ingilizce === "") {
                ingilizceSelect.classList.add("hata");
                ingilizceHata.classList.remove("gizli");
                formGecerli = false;
            } else {
                ingilizceSelect.classList.remove("hata");
                ingilizceHata.classList.add("gizli");
            }
                    // 6
            if (!formGecerli) {
                return; // hatalıysa KAYDETME
            }


            // seçilen cinsiyeti bulur
            const seciliCinsiyet = document.querySelector('input[name="gender"]:checked').value;
            // "querySelector" : arama yapar. Burada "adı gender olan ve
            //şu an işaretli (:checked) olan kutuyu bul ve değerini al anlamında


            // HAFTA 5: bütün bilgileri tek bir NESNEDE topla
            const profil = {
                bolum: bolum,
                gano: ganoSayi,          // sayı olarak saklıyoruz, ilanlar sayfasında karşılaştıracağız
                ingilizce: ingilizce,
                cinsiyet: seciliCinsiyet,
                alan: alan
            };

            // HAFTA 5: nesneyi JSON metnine çevirip localStorage'a kaydet
            localStorage.setItem("profil", JSON.stringify(profil));

            kartiGoster(profil);

            // kişiyi oluşturulan karta doğru kaydır
            sonucAlani.scrollIntoView({ behavior: "smooth" });
        });

        // HAFTA 5: Profili Temizle düğmesi
        const silDugmesi = document.getElementById("profilSil");
        silDugmesi.addEventListener("click", () => {
            localStorage.removeItem("profil"); // kaydı sil
            profilFormu.reset();               // form kutularını boşalt
            sonucAlani.innerHTML = "";         // kartı kaldır
        });
    }




    //  İlan sayfası internships.html tıklama/sayaç
    const takipSayacEl = document.getElementById("takip-sayisi");
    const takipButonlari = document.querySelectorAll(".btn-takip");
    // querySelectorAll(".btn-takip") :
    //tabloda kaç tane ilan varsa hepsindeki takip butonlarını bir dizi yapar

    // HAFTA 5: takip edilen ilanların adlarını bir DİZİDE tutuyoruz, örn: ["stm", "aselsan"]
    // kayıt yoksa boş dizi [] ile başla
    let takipListesi = [];
    const kayitliTakip = localStorage.getItem("takipler");
    if (kayitliTakip !== null) {
        takipListesi = JSON.parse(kayitliTakip); // metin -> dizi
    }

    takipButonlari.forEach((buton) => {
        const ilanAdi = buton.getAttribute("data-ilan"); // html'deki data-ilan="stm" gibi

        // HAFTA 5: sayfa açılınca bu ilan listede varsa yeşil başlat
        if (takipListesi.includes(ilanAdi)) {
            buton.classList.add("takipte");
            buton.textContent = "✓ Takip Ediliyor";
        }

        // Kullanıcı ilanının yanındaki butona basarsa sayfa yenilenmeden buton yeşile
        //dönüp "Takip Ediliyor" oluyor, bir daha basarsa takipten çıkıyor ve yukarıdaki
        //sayaç canlı olarak güncelleniyor.
        buton.addEventListener("click", () => {
            // butonları kontrol et
            if (!buton.classList.contains("takipte")) {
                buton.classList.add("takipte");
                buton.textContent = "✓ Takip Ediliyor";
            } else {
                buton.classList.remove("takipte");
                buton.textContent = "+ Takip Et";
            }

            // HAFTA 5: listeyi baştan kur: yeşil olan butonların ilan adlarını topla
            takipListesi = [];
            takipButonlari.forEach((b) => {
                if (b.classList.contains("takipte")) {
                    takipListesi.push(b.getAttribute("data-ilan"));
                }
            });

            // diziyi JSON metnine çevirip kaydet
            localStorage.setItem("takipler", JSON.stringify(takipListesi));

            // sayacı güncelle (artık dizinin uzunluğu = takip sayısı)
            takipSayacEl.textContent = takipListesi.length;
        });
    });

    // sayfa açılınca sayaç kayıtlı sayıyla başlasın
    if (takipSayacEl) {
        takipSayacEl.textContent = takipListesi.length;
    }




    // HAFTA 5: İLAN UYGUNLUĞU (internships.html)
    // info.html'de kaydedilen profili burada okuyup her ilanın şartlarıyla karşılaştırıyoruz.
    // Bir sayfada girilen veri başka sayfada kullanılıyor: localStorage'ın asıl faydası bu.
    const uygunlukKutusu = document.getElementById("uygunluk-ozeti");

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

    if (uygunlukKutusu) {
        const kayitliMetin = localStorage.getItem("profil");

        if (kayitliMetin === null) {
            uygunlukKutusu.innerHTML = 'Hangi ilanlara uygun olduğunu görmek için önce <a href="info.html">bilgilerini gir</a>.';
        } else {
            const profil = JSON.parse(kayitliMetin);
            const satirlar = document.querySelectorAll("tbody tr");
            let uygunSayisi = 0;

            satirlar.forEach((satir) => {
                const minGano = Number(satir.getAttribute("data-gano")); // metin -> sayı
                const minDil = satir.getAttribute("data-dil");
                const sonuc = satir.querySelector(".uygunluk");

                if (profil.gano < minGano) {
                    sonuc.textContent = "✗ GANO yetersiz";
                    sonuc.classList.add("uygun-degil");
                } else if (dilPuani(profil.ingilizce) < dilPuani(minDil)) {
                    sonuc.textContent = "✗ İngilizce yetersiz";
                    sonuc.classList.add("uygun-degil");
                } else {
                    sonuc.textContent = "✓ Sana uygun";
                    sonuc.classList.add("uygun");
                    uygunSayisi = uygunSayisi + 1;
                }
            });

            uygunlukKutusu.textContent = "Profilin: GANO " + profil.gano + ", İngilizce " + profil.ingilizce +
                ". " + satirlar.length + " ilandan " + uygunSayisi + " tanesi sana uygun.";
        }
    }

});
