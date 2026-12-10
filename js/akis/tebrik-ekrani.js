// Doğru cevap sonrası ilgili sahne numarasının MP3 kaydını (4,7,10,12,14,17,20,22,24,27,30,32) çalar
class TebrikEkrani {
  constructor(oyun) {
    this.oyun = oyun;
  }

  ekraniAc() {
    const oyun = this.oyun;
    const durum = oyun.durum;
    const sonCanavarMi = durum.canavarSirasi == 2;
    const sonAsamaMi = durum.asamaSirasi == 2;

    // Sahne 32: Tüm ayırma işlemleri tamamlandı -> sesler/32.mp3
    if (sonAsamaMi && sonCanavarMi) {
      oyun.profesor.profesorKonussun(
        "You completed the separation process correctly! The monsters have been cleared away. Thank you.",
        "Continue",
        () => oyun.ekranlar.rozet.ekraniAc(),
        "",
        "",
        SesHaritasi.sahneSesiGetir(32)
      );
      return;
    }

    // Sahne 4, 7, 10, 14, 17, 20, 24, 27, 30: Her canavar sonrası kendi sahne numarasının MP3'ü çalar
    const aktifAsama = ASAMA_LISTESI[durum.asamaSirasi];
    const dogruSahneNo = aktifAsama.dogruSahneNolari[durum.canavarSirasi];

    oyun.profesor.profesorKonussun(
      "Great job! You’re doing very well!",
      "Next",
      () => {
        if (sonCanavarMi) {
          this.sonrakiAsamayaGec();
        } else {
          this.sonrakiCanavaraGec();
        }
      },
      "",
      "",
      SesHaritasi.sahneSesiGetir(dogruSahneNo)
    );
  }

  sonrakiAsamayaGec() {
    const oyun = this.oyun;
    const durum = oyun.durum;
    const bitenAsamaSirasi = durum.asamaSirasi;
    durum.asamaSirasi++;
    durum.canavarSirasi = 0;
    oyun.ilerlemeNoktalari.noktalariBoya(durum);

    let ekstraKartlar = "";
    if (bitenAsamaSirasi == 1) {
      ekstraKartlar = KartListesi.kartlariHtmlYap(ASAMA_LISTESI[2].kartlar);
    }

    // Sahne 12 (12.mp3) veya Sahne 22 (22.mp3)
    const gecisSahneNo = ASAMA_LISTESI[bitenAsamaSirasi].sonrakiSahneNo;
    oyun.profesor.profesorKonussun(
      ASAMA_LISTESI[bitenAsamaSirasi].sonrakiYazi,
      "Continue",
      () => oyun.ekranlar.soru.ekraniAc(),
      ekstraKartlar,
      "",
      SesHaritasi.sahneSesiGetir(gecisSahneNo)
    );
  }

  sonrakiCanavaraGec() {
    this.oyun.durum.canavarSirasi++;
    this.oyun.ekranlar.soru.ekraniAc();
  }
}
