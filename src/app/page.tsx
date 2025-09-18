import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-green-600">DiyetPro</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">Ana Sayfa</Link>
              <Link href="/hizmetler" className="text-gray-700 hover:text-green-600 transition-colors">Hizmetler</Link>
              <Link href="/hakkimda" className="text-gray-700 hover:text-green-600 transition-colors">Hakkımda</Link>
              <Link href="/iletisim" className="text-gray-700 hover:text-green-600 transition-colors">İletişim</Link>
            </div>
            <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors">
              Randevu Al
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold text-gray-900 mb-6">
                Sağlıklı Yaşam
                <span className="text-green-600 block">Başlar Burada</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Uzman diyetisyen rehberliğinde kişiselleştirilmiş beslenme programları ile 
                hedeflerinize ulaşın. Sağlıklı yaşam tarzınızı birlikte oluşturalım.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-colors">
                  Ücretsiz Konsültasyon
                </button>
                <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-600 hover:text-white transition-colors">
                  Hizmetleri İncele
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl p-8 text-white">
                <div className="text-center">
                  <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-4xl">🥗</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Kişiselleştirilmiş Diyet</h3>
                  <p className="text-lg opacity-90">
                    Size özel hazırlanan beslenme programları ile sağlıklı hedeflerinize ulaşın
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Hizmetlerimiz</h2>
            <p className="text-xl text-gray-600">Sağlıklı yaşam için kapsamlı çözümler</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-white">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Beslenme Analizi</h3>
              <p className="text-gray-600">
                Mevcut beslenme alışkanlıklarınızı analiz ederek kişiselleştirilmiş öneriler sunuyoruz.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-white">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Hedef Odaklı Program</h3>
              <p className="text-gray-600">
                Kilo verme, kilo alma veya sağlıklı yaşam hedeflerinize uygun programlar.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-white">💬</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sürekli Destek</h3>
              <p className="text-gray-600">
                Süreç boyunca düzenli takip ve motivasyon desteği ile yanınızdayız.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl p-8 text-white">
                <div className="text-center">
                  <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-4xl">👩‍⚕️</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Uzman Diyetisyen</h3>
                  <p className="text-lg opacity-90">
                    10+ yıl deneyim ile sağlıklı yaşam yolculuğunuzda rehberiniz
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Neden <span className="text-green-600">DiyetPro</span>?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Kişiselleştirilmiş Yaklaşım</h4>
                    <p className="text-gray-600">Her bireyin ihtiyacına özel beslenme programları</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Bilimsel Temelli</h4>
                    <p className="text-gray-600">Güncel araştırmalara dayalı beslenme önerileri</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Sürekli Takip</h4>
                    <p className="text-gray-600">Düzenli kontroller ve program güncellemeleri</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Sağlıklı Yaşam Yolculuğunuza Başlayın
          </h2>
          <p className="text-xl text-white opacity-90 mb-8">
            Ücretsiz konsültasyon ile hedeflerinizi belirleyin ve size özel programınızı alın
          </p>
          <button className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors">
            Hemen Başla
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-green-400 mb-4">DiyetPro</h3>
              <p className="text-gray-400">
                Sağlıklı yaşam için profesyonel beslenme danışmanlığı
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Hızlı Linkler</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link></li>
                <li><Link href="/hizmetler" className="hover:text-white transition-colors">Hizmetler</Link></li>
                <li><Link href="/hakkimda" className="hover:text-white transition-colors">Hakkımda</Link></li>
                <li><Link href="/iletisim" className="hover:text-white transition-colors">İletişim</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Hizmetler</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Beslenme Danışmanlığı</li>
                <li>Kilo Yönetimi</li>
                <li>Spor Beslenmesi</li>
                <li>Özel Diyetler</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">İletişim</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 +90 555 123 45 67</li>
                <li>📧 info@diyetpro.com</li>
                <li>📍 İstanbul, Türkiye</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 DiyetPro. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
