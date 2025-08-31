import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Code2, Headphones, Server, Shield, Rocket } from "lucide-react";

export default function App() {
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { name: form.name.value, email: form.email.value, message: form.message.value };
    try {
      // при желании поменяй на свой бэкенд: /api/contact
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("Bad status");
      setStatus("ok");
      if (typeof form.reset === "function") form.reset();
    } catch (err) {
      setStatus("err");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cyan-50 to-white text-gray-800">
      <header className="w-full bg-white/80 backdrop-blur sticky top-0 z-50 shadow-sm">
        <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
          <span className="font-bold text-xl text-cyan-600">NovaIT Remote</span>
          <ul className="flex gap-6 font-medium">
            <li><a href="#services" className="hover:text-cyan-600">Услуги</a></li>
            <li><a href="#about" className="hover:text-cyan-600">О нас</a></li>
            <li><a href="#contact" className="hover:text-cyan-600">Контакты</a></li>
          </ul>
        </nav>
      </header>

      <section className="flex flex-col items-center justify-center flex-1 text-center py-24 px-6">
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6">
          Удалённая поддержка, разработка ПО и IT-консалтинг
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="max-w-2xl text-lg md:text-xl mb-8 text-gray-600">
          Комплексные IT-решения для бизнеса: DevOps, автоматизация, сопровождение и консультации.
        </motion.p>
        <a href="#contact" className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md">
          Связаться с нами
        </a>
      </section>

      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Наши услуги</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card icon={<Server />} title="Удалённая поддержка" desc="Техническое сопровождение и мониторинг 24/7." />
            <Card icon={<Code2 />} title="Разработка ПО" desc="Web и backend-разработка, интеграции и CI/CD." />
            <Card icon={<Headphones />} title="IT-консалтинг" desc="Оптимизация инфраструктуры и бизнес-процессов." />
          </div>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Почему выбирают нас</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Feature icon={<Cpu />} text="Современные технологии" />
            <Feature icon={<Shield />} text="Надёжная безопасность" />
            <Feature icon={<Rocket />} text="Быстрый старт проектов" />
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Свяжитесь с нами</h2>
          <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 space-y-4">
            <input name="name" placeholder="Ваше имя" required className="w-full border p-3 rounded-lg" />
            <input name="email" type="email" placeholder="Email" required className="w-full border p-3 rounded-lg" />
            <textarea name="message" placeholder="Сообщение" rows="4" className="w-full border p-3 rounded-lg" />
            <button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-semibold">
              Отправить
            </button>
            {status === "ok" && <p className="text-green-600">Сообщение отправлено!</p>}
            {status === "err" && <p className="text-red-600">Ошибка отправки. Попробуйте ещё раз.</p>}
          </form>
        </div>
      </section>

      <footer className="bg-gray-800 text-gray-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm">
          © {new Date().getFullYear()} NovaIT. Все права защищены.
        </div>
      </footer>
    </div>
  );
}

function Card({ icon, title, desc }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="bg-white p-6 rounded-2xl shadow-md text-center">
      <div className="text-cyan-600 flex justify-center mb-4">{icon}</div>
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  );
}
function Feature({ icon, text }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="text-cyan-600 mb-2">{icon}</div>
      <p className="font-medium">{text}</p>
    </div>
  );
}
