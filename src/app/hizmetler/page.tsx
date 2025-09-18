import Link from 'next/link';
import Navigation from '@/components/Navigation';

const services = [
  {
    id: 1,
    title: "Kişisel Beslenme Danışmanlığı",
    description: "Birebir görüşmelerle size özel beslenme programı hazırlıyoruz.",
    features: ["Detaylı vücut analizi", "Kişisel diyet programı", "Haftalık takip", "WhatsApp desteği"],
    price: "₺500",
    duration: "60 dakika",
    icon: "👤",
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Online Diyet Programı",
    description: "Uzaktan takip ile esnek ve etkili beslenme çözümleri.",
    features: ["Online konsültasyon", "Dijital diyet listesi", "Mobil uygulama", "7/24 destek"],
    price: "₺300",
    duration: "30 dakika",
    icon: "💻",
    color: "bg-green-500"
  },
  {
    id: 3,
    title: "Spor Beslenmesi",
    description: "Sporcu performansını artıran özel beslenme programları.",
    features: ["Performans analizi", "Antrenman öncesi/sonrası beslenme", "Supplement önerileri", "Yarışma hazırlığı"],
    price: "₺600",
    duration: "75 dakika",
    icon: "🏃‍♂️",
    color: "bg-orange-500"
  },
  {
    id: 4,
    title: "Hamilelik Beslenmesi",
    description: "Anne ve bebek sağlığı için özel beslenme desteği.",
    features: ["Trimester bazlı beslenme", "Vitamin-mineral desteği", "Kilo takibi", "Doğum sonrası beslenme"],
    price: "₺450",
    duration: "60 dakika",
    icon: "🤱",
    color: "bg-pink-500"
  },
  {
    id: 5,
    title: "Çocuk Beslenmesi",
    description: "Çocukların sağlıklı büyümesi için beslenme rehberliği.",
    features: ["Yaş gruplarına özel menüler", "Okul beslenmesi", "Alerji yönetimi", "Aile eğitimi"],
    price: "₺400",
    duration: "45 dakika",
    icon: "👶",
    color: "bg-purple-500"
  },
  {
    id: 6,
    title: "Hastalık Yönetimi",
    description: "Diyabet, hipertansiyon gibi hastalıklarda beslenme desteği.",
    features: ["Tıbbi beslenme tedavisi", "İlaç-besin etkileşimi", "Komplikasyon önleme", "Doktor koordinasyonu"],
    price: "₺550",
    duration: "90 dakika",
    icon: "🏥",
    color: "bg-red-500"
  }
];

export default function Hizmetler() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Profesyonel <span className="text-emerald-600">Beslenme Hizmetleri</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Her yaş ve ihtiyaca uygun, bilimsel temelli beslenme çözümleri ile sağlıklı yaşamınızı destekliyoruz.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="p-8">
                  <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center text-2xl text-white mb-6 mx-auto`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{service.title}</h3>
                  <p className="text-gray-600 mb-6 text-center">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 text-emerald-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-6">
                    <div className="flex justify-between items-center mb-4">
                      <div className="text-2xl font-bold text-emerald-600">{service.price}</div>
                      <div className="text-sm text-gray-500">{service.duration}</div>
                    </div>
                    <Link 
                      href="/iletisim" 
                      className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors text-center block font-semibold"
                    >
                      Randevu Al
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nasıl <span className="text-emerald-600">Çalışıyoruz?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              4 adımda size özel beslenme programınızı hazırlıyoruz
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "1", title: "İlk Görüşme", desc: "Detaylı anamnez ve hedef belirleme", icon: "📋" },
              { step: "2", title: "Analiz", desc: "Vücut kompozisyonu ve beslenme alışkanlıkları", icon: "📊" },
              { step: "3", title: "Program", desc: "Kişiselleştirilmiş beslenme programı hazırlama", icon: "📝" },
              { step: "4", title: "Takip", desc: "Düzenli kontroller ve program güncellemeleri", icon: "📈" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sıkça Sorulan <span className="text-emerald-600">Sorular</span>
            </h2>
          </div>
          
          <div className="space-y-6">
            {[
              {
                q: "Diyet programı ne kadar sürede sonuç verir?",
                a: "Kişiden kişiye değişmekle birlikte, genellikle 2-4 hafta içinde ilk sonuçları görebilirsiniz. Kalıcı sonuçlar için 3-6 aylık bir süreç öneriyoruz."
              },
              {
                q: "Online danışmanlık nasıl çalışır?",
                a: "Video görüşme ile detaylı görüşme yapıyoruz. Dijital ortamda size özel diyet programınızı hazırlayıp WhatsApp üzerinden sürekli destek sağlıyoruz."
              },
              {
                q: "Hamilelik döneminde diyet yapabilir miyim?",
                a: "Hamilelik döneminde kilo verme diyeti önerilmez. Ancak sağlıklı beslenme programı ile hem anne hem bebek sağlığını destekleyebiliriz."
              },
              {
                q: "Spor yapmayanlar için de program hazırlıyor musunuz?",
                a: "Elbette! Yaşam tarzınıza uygun, spor yapmadan da etkili sonuçlar alabileceğiniz beslenme programları hazırlıyoruz."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Sağlıklı Yaşamınıza Bugün Başlayın
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Size en uygun hizmeti seçin ve uzman desteği ile hedeflerinize ulaşın
          </p>
          <Link 
            href="/iletisim" 
            className="bg-white text-emerald-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold inline-block"
          >
            Ücretsiz Konsültasyon Al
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