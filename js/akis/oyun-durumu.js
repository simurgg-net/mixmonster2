// oyun nerede kaldı: hangi aşama, hangi canavar, kaç hata
class OyunDurumu{
  constructor(){
    this.bastanBasla();
  }
  bastanBasla(){
    this.asamaSirasi=0;    // 0,1,2 = 3 aşama
    this.canavarSirasi=0;  // 0,1,2 = 3 canavar
    this.hataSayisi=0;
  }
  // üstteki 9 noktadan kaçı dolu olacak
  kacNoktaDolu(){
    return this.asamaSirasi*3+this.canavarSirasi;
  }
}
