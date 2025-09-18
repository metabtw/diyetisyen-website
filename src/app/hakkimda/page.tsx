import Link from 'next/link';
import Navigation from '@/components/Navigation';

export default function Hakkimda() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Merhaba, Ben <span className="text-emerald-600">Dyt. Ayşe Yılmaz</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                5 yılı aşkın deneyimimle, binlerce kişinin sağlıklı yaşam hedeflerine ulaşmasına yardımcı oldum. 
                Beslenme bilimi tutkum ve insanlara değer katma arzumla bu yolda ilerliyorum.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/iletisim" 
                  className="bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-all duration-300 text-center font-semibold"
                >
                  Randevu Al
                </Link>
                <Link 
                  href="/hizmetler" 
                  className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-lg hover:bg-emerald-600 hover:text-white transition-all duration-300 text-center font-semibold"
                >
                  Hizmetlerimi İncele
                </Link>
              </div>
            </div>
            <div className="slide-up">
              <div className="relative">
                <div className="bg-emerald-100 rounded-2xl p-8">
                  <div className="bg-white rounded-full w-48 h-48 mx-auto mb-6 flex items-center justify-center shadow-lg">
                    <svg className="w-32 h-32 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Diyetisyen Ayşe Yılmaz</h3>
                    <p className="text-emerald-600 font-semibold">Beslenme ve Diyet Uzmanı</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Eğitim ve <span className="text-emerald-600">Deneyim</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Akademik eğitimim ve profesyonel deneyimim ile size en iyi hizmeti sunuyorum
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                <svg className="w-8 h-8 text-emerald-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
                </svg>
                Eğitim
              </h3>
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Beslenme ve Diyetetik Lisans</h4>
                  <p className="text-emerald-600 font-medium mb-2">Hacettepe Üniversitesi</p>
                  <p className="text-gray-600">2015 - 2019</p>
                  <p className="text-sm text-gray-500 mt-2">Fakülte birincisi ile mezun oldum</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Spor Beslenmesi Sertifikası</h4>
                  <p className="text-blue-600 font-medium mb-2">Uluslararası Spor Beslenme Derneği</p>
                  <p className="text-gray-600">2020</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Klinik Beslenme Yüksek Lisans</h4>
                  <p className="text-purple-600 font-medium mb-2">İstanbul Üniversitesi</p>
                  <p className="text-gray-600">2020 - 2022</p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                <svg className="w-8 h-8 text-emerald-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"/>
                </svg>
                Deneyim
              </h3>
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Serbest Diyetisyen</h4>
                  <p className="text-emerald-600 font-medium mb-2">Özel Kliniğim</p>
                  <p className="text-gray-600 mb-2">2022 - Devam Ediyor</p>
                  <p className="text-sm text-gray-500">500+ kişiye kişiselleştirilmiş beslenme danışmanlığı</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Klinik Diyetisyen</h4>
                  <p className="text-blue-600 font-medium mb-2">Acıbadem Hastanesi</p>
                  <p className="text-gray-600 mb-2">2020 - 2022</p>
                  <p className="text-sm text-gray-500">Dahiliye ve endokrinoloji kliniklerinde çalıştım</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Stajyer Diyetisyen</h4>
                  <p className="text-orange-600 font-medium mb-2">Hacettepe Üniversitesi Hastanesi</p>
                  <p className="text-gray-600 mb-2">2019 - 2020</p>
                  <p className="text-sm text-gray-500">Klinik beslenme ve toplum beslenmesi deneyimi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Uzmanlık <span className="text-emerald-600">Alanlarım</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Farklı alanlarda edindiğim deneyim ve uzmanlıklarım
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Kilo Yönetimi",
                description: "Sağlıklı kilo verme ve kilo alma programları",
                icon: "⚖️",
                color: "bg-green-100 text-green-600"
              },
              {
                title: "Spor Beslenmesi",
                description: "Sporcu performansını artıran beslenme stratejileri",
                icon: "🏃‍♂️",
                color: "bg-blue-100 text-blue-600"
              },
              {
                title: "Diyabet Yönetimi",
                description: "Kan şekeri kontrolü için beslenme planları",
                icon: "🩺",
                color: "bg-red-100 text-red-600"
              },
              {
                title: "Hamilelik Beslenmesi",
                description: "Anne ve bebek sağlığı için özel programlar",
                icon: "🤱",
                color: "bg-pink-100 text-pink-600"
              },
              {
                title: "Çocuk Beslenmesi",
                description: "Büyüme çağındaki çocuklar için beslenme",
                icon: "👶",
                color: "bg-purple-100 text-purple-600"
              },
              {
                title: "Beslenme Eğitimi",
                description: "Sağlıklı yaşam tarzı kazandırma",
                icon: "📚",
                color: "bg-yellow-100 text-yellow-600"
              }
            ].map((area, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-16 h-16 ${area.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {area.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Başarılarım ve <span className="text-emerald-600">Sertifikalarım</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-emerald-200"></div>
            
            {[
              {
                year: "2024",
                title: "500+ Başarılı Danışan",
                description: "Kişisel kliniğimde 500'den fazla kişiye başarılı beslenme danışmanlığı verdim"
              },
              {
                year: "2023",
                title: "En İyi Diyetisyen Ödülü",
                description: "İstanbul Sağlık Platformu tarafından yılın en başarılı diyetisyeni seçildim"
              },
              {
                year: "2022",
                title: "Klinik Açılışı",
                description: "Kendi özel kliniğimi açarak serbest meslek hayatıma başladım"
              },
              {
                year: "2021",
                title: "Uluslararası Sertifika",
                description: "Avrupa Beslenme Derneği'nden uluslararası beslenme uzmanı sertifikası aldım"
              }
            ].map((achievement, index) => (
              <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-100">
                    <div className="text-emerald-600 font-bold text-lg mb-2">{achievement.year}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-600 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-emerald-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Beslenme <span className="text-emerald-600">Felsefem</span>
          </h2>
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-6">
              "Beslenme sadece kilo vermek değil, yaşam kalitesini artırmaktır. Her birey özeldir ve 
              beslenme programı da o kişiye özel olmalıdır. Amacım, sürdürülebilir ve keyifli bir 
              yaşam tarzı oluşturmanıza yardımcı olmaktır."
            </blockquote>
            <div className="text-emerald-600 font-semibold">- Dyt. Ayşe Yılmaz</div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Değerlerim
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Bilimsel Yaklaşım",
                description: "Tüm önerilerim güncel bilimsel araştırmalara dayanır",
                icon: "🔬"
              },
              {
                title: "Kişiselleştirme",
                description: "Her danışanım için özel çözümler üretirim",
                icon: "👤"
              },
              {
                title: "Sürdürülebilirlik",
                description: "Yaşam boyu sürdürülebilir alışkanlıklar kazandırırım",
                icon: "♻️"
              }
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Benimle Çalışmaya Hazır mısınız?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Sağlıklı yaşam yolculuğunuzda size rehberlik etmek için buradayım
          </p>
          <Link 
            href="/iletisim" 
            className="bg-white text-emerald-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold inline-block"
          >
            Hemen Randevu Al
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Diyetisyen</h3>
              <p className="text-gray-400">
                Sağlıklı yaşam için profesyonel beslenme danışmanlığı
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hızlı Linkler</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link></li>
                <li><Link href="/hakkimda" className="hover:text-white transition-colors">Hakkımda</Link></li>
                <li><Link href="/hizmetler" className="hover:text-white transition-colors">Hizmetler</Link></li>
                <li><Link href="/iletisim" className="hover:text-white transition-colors">İletişim</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hizmetler</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Kişisel Danışmanlık</li>
                <li>Online Program</li>
                <li>Spor Beslenmesi</li>
                <li>Hamilelik Beslenmesi</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">İletişim</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 +90 555 123 45 67</li>
                <li>📧 info@diyetisyen.com</li>
                <li>📍 İstanbul, Türkiye</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Diyetisyen. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}