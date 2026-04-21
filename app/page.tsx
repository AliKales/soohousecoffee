import Image from "next/image";
import { menu } from "./data/menu";
import { LocalBusinessJsonLd, MenuJsonLd } from "./components/JsonLd";

const ADDRESS = "Altınşehir, Muammer Aksoy Cd. No:77/C, 16230 Ni̇lüfer/Bursa";
const MAPS_URL = "https://maps.app.goo.gl/xxZMi4jDTmp9i5GU6";
const INSTAGRAM_URL = "https://www.instagram.com/soohousecoffee_ozluce";
const PHONE = "05057797678";
const EMAIL = "merhaba@soohousecoffee.com";

const photos = [
  {
    src: "/photos/photo2.jpg",
    alt: "Barista kahve hazırlıyor",
  },
  {
    src: "/photos/photo3.jpg",
    alt: "Latte art ile kapuçino",
  },
  {
    src: "/photos/photo4.jpg",
    alt: "Kahve dükkanı iç mekanı",
  },
  {
    src: "/photos/photo5.jpg",
    alt: "Filtre kahve demleme",
  },
  {
    src: "/photos/photo6.jpg",
    alt: "Espresso makinesi",
  },
  {
    src: "/photos/photo7.jpg",
    alt: "Kahve ve tatlı",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-[var(--bg)]">
      <LocalBusinessJsonLd />
      <MenuJsonLd />
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[var(--bg)]/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="SooHouse Coffee logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
            />
            <span className="font-semibold tracking-tight text-[var(--accent-dark)]">
              SooHouse Coffee
            </span>
          </a>
          <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
            <li><a href="#hakkimizda" className="hover:text-[var(--accent)]">Hakkımızda</a></li>
            <li><a href="#galeri" className="hover:text-[var(--accent)]">Galeri</a></li>
            <li><a href="#menu" className="hover:text-[var(--accent)]">Menü</a></li>
            <li><a href="#iletisim" className="hover:text-[var(--accent)]">İletişim</a></li>
          </ul>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[var(--accent-dark)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent)] sm:inline-block"
          >
            Yol Tarifi
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="top"
        className="relative isolate overflow-hidden"
      >
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1800&q=80"
            alt="SooHouse Coffee atmosferi"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[var(--bg)]" />
        </div>
        <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center gap-6 px-4 py-24 sm:px-6 md:min-h-[80vh]">
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-widest text-white backdrop-blur">
            Özlüce · Bursa
          </span>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
            Her yudumda <span className="text-[#f0c98a]">ev sıcaklığı</span>.
          </h1>
          <p className="max-w-xl text-base text-white/90 sm:text-lg">
            SooHouse Coffee'ye hoş geldiniz. Özenle seçilmiş çekirdekler,
            kendi kavurmamız ve samimi bir ortam sizi bekliyor.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-full bg-[var(--accent-dark)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]"
            >
              Menüyü Gör
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/70 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
            >
              Haritada Aç
            </a>
          </div>
        </div>
      </section>

      {/* Hakkımızda */}
      <section id="hakkimizda" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              Hakkımızda
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Küçük bir mahalle kahvecisi, büyük bir tutkuyla.
            </h2>
            <p className="mt-5 text-[var(--muted)] leading-relaxed">
              SooHouse Coffee, 2025 yılında Özlüce'nin sakin sokaklarında kuruldu.
              Single origin çekirdeklerimizi kendi atölyemizde kavuruyor, her espressoyu
              tazeliğinden ödün vermeden hazırlıyoruz. Tatlılarımız her sabah taze olarak
              yapılır; mekanımız ise çalışmaya, sohbete ve demlenmeye davet eder.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <li className="rounded-xl bg-[var(--bg-alt)] p-4">
                <div className="text-2xl font-bold text-[var(--accent-dark)]">7+</div>
                <div className="text-[var(--muted)]">Yıllık deneyim</div>
              </li>
              <li className="rounded-xl bg-[var(--bg-alt)] p-4">
                <div className="text-2xl font-bold text-[var(--accent-dark)]">%100</div>
                <div className="text-[var(--muted)]">Kendi kavurmamız</div>
              </li>
              <li className="rounded-xl bg-[var(--bg-alt)] p-4">
                <div className="text-2xl font-bold text-[var(--accent-dark)]">Taze</div>
                <div className="text-[var(--muted)]">Günlük tatlılar</div>
              </li>
              <li className="rounded-xl bg-[var(--bg-alt)] p-4">
                <div className="text-2xl font-bold text-[var(--accent-dark)]">Özel</div>
                <div className="text-[var(--muted)]">Atmosfer</div>
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/photos/photo1.jpg"
              alt="SooHouse Coffee mekan içi"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section id="galeri" className="bg-[var(--bg-alt)] py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
            Galeri
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Fotoğraflar</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {photos.map((p, i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden rounded-2xl bg-black/5"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menü */}
      <section id="menu" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              Menü
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Lezzetlerimiz
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)]">Fiyatlar Türk Lirası (₺) cinsindendir.</p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {menu.map((cat) => (
            <div
              key={cat.title}
              className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-xl font-bold text-[var(--accent-dark)]">
                {cat.title}
              </h3>
              <ul className="mt-5 divide-y divide-black/5">
                {cat.items.map((item) => (
                  <li key={item.name} className="flex items-start justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <div className="font-medium">{item.name}</div>
                      {item.description && (
                        <div className="text-sm text-[var(--muted)]">
                          {item.description}
                        </div>
                      )}
                    </div>
                    <div className="whitespace-nowrap font-semibold text-[var(--accent-dark)]">
                      ₺{item.price}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* İletişim & Konum */}
      <section id="iletisim" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              İletişim
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Bize ulaşın
            </h2>
            <p className="mt-4 text-[var(--muted)]">
              Her gün sizi bekliyoruz. Sipariş, rezervasyon veya özel etkinlikler için
              bize yazabilirsiniz.
            </p>

            <dl className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <span className="mt-0.5">📍</span>
                <div>
                  <dt className="font-semibold">Adres</dt>
                  <dd className="text-[var(--muted)]">{ADDRESS}</dd>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[var(--accent-dark)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Google Haritalar'da aç →
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5">🕒</span>
                <div>
                  <dt className="font-semibold">Çalışma Saatleri</dt>
                  <dd className="text-[var(--muted)]">Pazartesi – Cuma: 08:00 – 24:00</dd>
                  <dd className="text-[var(--muted)]">Cumartesi – Pazar: 08:00 – 24:00</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5">📞</span>
                <div>
                  <dt className="font-semibold">Telefon</dt>
                  <dd>
                    <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="text-[var(--accent-dark)] hover:text-[var(--accent)]">
                      {PHONE}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5">✉️</span>
                <div>
                  <dt className="font-semibold">E-posta</dt>
                  <dd>
                    <a href={`mailto:${EMAIL}`} className="text-[var(--accent-dark)] hover:text-[var(--accent)]">
                      {EMAIL}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5">📷</span>
                <div>
                  <dt className="font-semibold">Instagram</dt>
                  <dd>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-dark)] hover:text-[var(--accent)]"
                    >
                      @soohousecoffee_ozluce
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Harita */}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Haritalar'da konumu aç"
            className="group relative block aspect-square w-full overflow-hidden rounded-3xl shadow-xl md:aspect-auto"
          >
            <iframe
              title="SooHouse Coffee konumu"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6092.563009210855!2d28.907327793579103!3d40.22504280000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14ca11dcc41c71b3%3A0x87b296fc0a80cce7!2sSooHouse%20Coffee%20%C3%96zl%C3%BCce!5e0!3m2!1sen!2str!4v1776759368929!5m2!1sen!2str"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-0 ring-[var(--accent)] transition group-hover:ring-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-[var(--accent-dark)] text-white/90">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="SooHouse Coffee logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full bg-white object-cover"
            />
            <div>
              <div className="font-semibold">SooHouse Coffee</div>
              <div className="text-xs text-white/70">© {new Date().getFullYear()} Tüm hakları saklıdır.</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Konum
            </a>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-white">
              {PHONE}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
