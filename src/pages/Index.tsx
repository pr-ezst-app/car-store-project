import { useState } from "react";
import Icon from "@/components/ui/icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const HERO_IMG =
  "https://cdn.ezst.app/projects/67f7835c-9efb-43df-ae68-08af3e2b45f2/files/a0e81d9c-8a2b-4bb6-97ea-df041de75fb0.jpg";

const CARS = [
  {
    id: 1,
    brand: "BMW",
    model: "M5 Competition",
    year: 2024,
    price: 9800000,
    mileage: 0,
    fuel: "Бензин",
    transmission: "Автомат",
    color: "Карбон Чёрный",
    badge: "Новый",
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
  },
  {
    id: 2,
    brand: "Mercedes",
    model: "AMG GT 63",
    year: 2023,
    price: 12500000,
    mileage: 8200,
    fuel: "Бензин",
    transmission: "Автомат",
    color: "Обсидиан",
    badge: "Хит",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
  },
  {
    id: 3,
    brand: "Porsche",
    model: "Cayenne Turbo",
    year: 2024,
    price: 15200000,
    mileage: 0,
    fuel: "Бензин",
    transmission: "Автомат",
    color: "Белый перламутр",
    badge: "Новый",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
  },
  {
    id: 4,
    brand: "Audi",
    model: "RS7 Sportback",
    year: 2023,
    price: 11300000,
    mileage: 15400,
    fuel: "Бензин",
    transmission: "Автомат",
    color: "Нардо Грей",
    badge: null,
    img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80",
  },
  {
    id: 5,
    brand: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    price: 8900000,
    mileage: 1200,
    fuel: "Электро",
    transmission: "Автомат",
    color: "Белый",
    badge: "Электро",
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
  },
  {
    id: 6,
    brand: "Range Rover",
    model: "Sport SVR",
    year: 2023,
    price: 13800000,
    mileage: 22000,
    fuel: "Дизель",
    transmission: "Автомат",
    color: "British Racing Green",
    badge: null,
    img: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=600&q=80",
  },
];

const BRANDS = ["Все бренды", "BMW", "Mercedes", "Porsche", "Audi", "Tesla", "Range Rover"];
const FUELS = ["Любой тип", "Бензин", "Дизель", "Электро"];

const SERVICES = [
  {
    icon: "Search",
    title: "Подбор автомобиля",
    desc: "Персональный менеджер подберёт идеальный вариант под ваш бюджет и стиль жизни.",
  },
  {
    icon: "CreditCard",
    title: "Кредит и лизинг",
    desc: "Выгодные условия финансирования от ведущих банков. Одобрение за 2 часа.",
  },
  {
    icon: "Wrench",
    title: "Trade-in",
    desc: "Оценим ваш автомобиль по рыночной стоимости и зачтём в счёт нового.",
  },
  {
    icon: "Shield",
    title: "Гарантия и страховка",
    desc: "Расширенная гарантия до 5 лет. Страхование КАСКО по специальным тарифам.",
  },
  {
    icon: "Truck",
    title: "Доставка по России",
    desc: "Доставим выбранный автомобиль в любой город России в течение 7 дней.",
  },
  {
    icon: "Star",
    title: "VIP-обслуживание",
    desc: "Персональный менеджер 24/7, тест-драйв на дому, уборка и хранение.",
  },
];

const STATS = [
  { value: "800+", label: "Автомобилей в наличии" },
  { value: "15 лет", label: "На рынке" },
  { value: "12 000", label: "Довольных клиентов" },
  { value: "98%", label: "Рекомендуют нас" },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Index() {
  const [activeSection, setActiveSection] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("Все бренды");
  const [selectedFuel, setSelectedFuel] = useState("Любой тип");
  const [maxPrice, setMaxPrice] = useState([16000000]);
  const [maxMileage, setMaxMileage] = useState([100000]);

  const filtered = CARS.filter((car) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      car.brand.toLowerCase().includes(query) ||
      car.model.toLowerCase().includes(query);
    const matchesBrand =
      selectedBrand === "Все бренды" || car.brand === selectedBrand;
    const matchesFuel =
      selectedFuel === "Любой тип" || car.fuel === selectedFuel;
    const matchesPrice = car.price <= maxPrice[0];
    const matchesMileage = car.mileage <= maxMileage[0];
    return matchesSearch && matchesBrand && matchesFuel && matchesPrice && matchesMileage;
  });

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl font-black tracking-wider text-white">
            AUTO<span className="gradient-text">DRIVE</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["home", "catalog", "about", "services"].map((s) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              className={`font-body text-sm font-medium uppercase tracking-widest transition-colors ${
                activeSection === s
                  ? "text-primary"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              {s === "home" && "Главная"}
              {s === "catalog" && "Каталог"}
              {s === "about" && "О нас"}
              {s === "services" && "Услуги"}
            </button>
          ))}
        </div>
        <Button
          onClick={() => scrollTo("catalog")}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-display text-base font-bold uppercase tracking-wider"
        >
          Найти авто
        </Button>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-primary/20 blur-[120px] pointer-events-none" />

        <div className="relative z-10 container mx-auto px-6 md:px-12 pt-24">
          <div className="max-w-2xl">
            <div className="animate-fade-in stagger-1 flex items-center gap-3 mb-6">
              <div className="line-accent" />
              <span className="font-body text-primary text-sm uppercase tracking-[0.3em] font-medium">
                Премиум дилер
              </span>
            </div>

            <h1 className="animate-fade-in stagger-2 font-display text-6xl md:text-8xl font-black uppercase leading-none tracking-tight mb-6">
              Ваш
              <br />
              <span className="gradient-text">Идеальный</span>
              <br />
              Автомобиль
            </h1>

            <p className="animate-fade-in stagger-3 font-body text-muted-foreground text-lg leading-relaxed mb-10 max-w-lg">
              Более 800 проверенных автомобилей премиум-класса. Прозрачные цены,
              полная история, гарантия качества.
            </p>

            <div className="animate-fade-in stagger-4 flex flex-wrap gap-4">
              <Button
                onClick={() => scrollTo("catalog")}
                size="lg"
                className="animate-glow bg-primary text-primary-foreground hover:bg-primary/90 font-display text-lg font-bold uppercase tracking-wider px-8"
              >
                <Icon name="Search" size={18} />
                Смотреть каталог
              </Button>
              <Button
                onClick={() => scrollTo("about")}
                size="lg"
                variant="outline"
                className="border-border text-white hover:bg-muted font-display text-lg font-semibold uppercase tracking-wider px-8"
              >
                О компании
              </Button>
            </div>

            <div className="animate-fade-in stagger-5 grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-border">
              {STATS.map((s, i) => (
                <div key={i}>
                  <div className="font-display text-3xl font-black gradient-text">{s.value}</div>
                  <div className="font-body text-xs text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <Icon name="ChevronDown" size={20} className="text-muted-foreground" />
        </div>
      </section>

      {/* CATALOG */}
      <section id="catalog" className="py-24 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="line-accent" />
              <span className="font-body text-primary text-sm uppercase tracking-[0.3em]">Автомобили</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tight mb-2">
              Каталог
            </h2>
            <p className="text-muted-foreground font-body">
              {filtered.length} из {CARS.length} автомобилей
            </p>
          </div>

          {/* Filters */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                Поиск
              </label>
              <div className="relative">
                <Icon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="BMW, Tesla..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-muted border-border text-white placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <div>
              <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                Бренд
              </label>
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="bg-muted border-border text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {BRANDS.map((b) => (
                    <SelectItem key={b} value={b} className="text-white focus:bg-muted">
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                Тип топлива
              </label>
              <Select value={selectedFuel} onValueChange={setSelectedFuel}>
                <SelectTrigger className="bg-muted border-border text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {FUELS.map((f) => (
                    <SelectItem key={f} value={f} className="text-white focus:bg-muted">
                      {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                Макс. цена: {formatPrice(maxPrice[0])}
              </label>
              <div className="pt-2 px-1">
                <Slider
                  value={maxPrice}
                  onValueChange={setMaxPrice}
                  min={1000000}
                  max={16000000}
                  step={500000}
                />
              </div>
            </div>

            <div className="lg:col-span-4 md:col-span-2">
              <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                Макс. пробег: {maxMileage[0].toLocaleString("ru-RU")} км
              </label>
              <div className="pt-2 px-1 max-w-xs">
                <Slider
                  value={maxMileage}
                  onValueChange={setMaxMileage}
                  min={0}
                  max={100000}
                  step={5000}
                />
              </div>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground font-body">
              <Icon name="Car" size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Автомобили не найдены. Измените фильтры.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((car, i) => (
                <div
                  key={car.id}
                  className="car-card bg-card border border-border rounded-2xl overflow-hidden cursor-pointer group"
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <img
                      src={car.img}
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    {car.badge && (
                      <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-display font-bold text-xs uppercase tracking-wider border-0">
                        {car.badge}
                      </Badge>
                    )}
                    <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="font-display text-lg font-bold text-primary">
                        {formatPrice(car.price)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-3">
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                        {car.brand} <span className="text-muted-foreground">{car.model}</span>
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">{car.year} · {car.color}</p>
                    </div>

                    <div className="flex items-center gap-4 mb-5">
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-body">
                        <Icon name="Gauge" size={14} className="text-primary" />
                        {car.mileage === 0 ? "Новый" : `${car.mileage.toLocaleString("ru-RU")} км`}
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-body">
                        <Icon name="Zap" size={14} className="text-primary" />
                        {car.fuel}
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-body">
                        <Icon name="Settings" size={14} className="text-primary" />
                        {car.transmission}
                      </div>
                    </div>

                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display text-base font-bold uppercase tracking-wider">
                      Подробнее
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 md:px-12 bg-card border-y border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="line-accent" />
                <span className="font-body text-primary text-sm uppercase tracking-[0.3em]">О компании</span>
              </div>
              <h2 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tight leading-none mb-6">
                15 лет на рынке
                <br />
                <span className="gradient-text">Премиум авто</span>
              </h2>
              <p className="font-body text-muted-foreground text-base leading-relaxed mb-6">
                AutoDrive — официальный дилер ведущих мировых брендов. Мы предлагаем
                только проверенные автомобили с полной историей обслуживания и
                прозрачными условиями сделки.
              </p>
              <p className="font-body text-muted-foreground text-base leading-relaxed mb-8">
                Наша команда из 50+ экспертов помогла более 12 000 клиентам найти
                идеальный автомобиль. Каждая машина проходит 150-точечную проверку
                перед продажей.
              </p>

              <div className="grid grid-cols-2 gap-5">
                {[
                  { icon: "Award", text: "Официальный дилер" },
                  { icon: "CheckCircle", text: "150-точечная проверка" },
                  { icon: "Clock", text: "Сделка за 1 день" },
                  { icon: "HeartHandshake", text: "Поддержка после покупки" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon name={item.icon} size={16} className="text-primary" />
                    </div>
                    <span className="font-body text-sm text-white">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <div
                  key={i}
                  className="bg-background border border-border rounded-2xl p-6 flex flex-col"
                >
                  <div className="font-display text-4xl font-black gradient-text mb-2">{s.value}</div>
                  <div className="font-body text-sm text-muted-foreground uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="line-accent" />
              <span className="font-body text-primary text-sm uppercase tracking-[0.3em]">Что мы предлагаем</span>
              <div className="line-accent" />
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tight">
              Наши услуги
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <div
                key={i}
                className="group bg-card border border-border rounded-2xl p-7 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <Icon name={svc.icon} size={22} className="text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white mb-3">
                  {svc.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-14 relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/20 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-primary/10 to-transparent" />
            <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative z-10">
              <h3 className="font-display text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-2">
                Готовы выбрать автомобиль?
              </h3>
              <p className="font-body text-muted-foreground">
                Оставьте заявку — менеджер перезвонит в течение 10 минут
              </p>
            </div>
            <Button
              size="lg"
              className="relative z-10 bg-primary text-primary-foreground hover:bg-primary/90 font-display text-lg font-bold uppercase tracking-wider px-10 shrink-0"
            >
              <Icon name="Phone" size={18} />
              Связаться с нами
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 md:px-12 py-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display text-xl font-black tracking-wider">
            AUTO<span className="gradient-text">DRIVE</span>
          </span>
          <p className="font-body text-xs text-muted-foreground">
            © 2024 AutoDrive. Все права защищены.
          </p>
          <div className="flex items-center gap-5 text-muted-foreground">
            <Icon name="Phone" size={16} className="text-primary" />
            <Icon name="Mail" size={16} className="text-primary" />
            <Icon name="MapPin" size={16} className="text-primary" />
          </div>
        </div>
      </footer>
    </div>
  );
}