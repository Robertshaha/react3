const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Тестовые данные для услуг
const mockServices = [
  {
    id: 1,
    name: "Индивидуальная тренировка по стрельбе",
    description: "Персональное занятие с инструктором",
    price: 5000,
    final_price: 4500,
    duration_minutes: 60,
    image_url: "https://via.placeholder.com/300x200/00b0ff/ffffff?text=Training",
    has_discount: true,
    discount_percent: 10,
    category_id: 1,
    category_name: "Стрелковые тренировки",
    category_slug: "shooting-training"
  },
  {
    id: 2,
    name: "Аренда пистолета Glock 17",
    description: "Прокат пистолета на 1 час",
    price: 1500,
    final_price: 1275,
    duration_minutes: 60,
    image_url: "https://via.placeholder.com/300x200/0081cc/ffffff?text=Glock+17",
    has_discount: true,
    discount_percent: 15,
    category_id: 2,
    category_name: "Аренда оружия",
    category_slug: "weapon-rental"
  },
  {
    id: 3,
    name: "Курс безопасности для новичков",
    description: "Базовый курс по технике безопасности",
    price: 10000,
    final_price: 8000,
    duration_minutes: 180,
    image_url: "https://via.placeholder.com/300x200/ffd200/000000?text=Safety+Course",
    has_discount: true,
    discount_percent: 20,
    category_id: 3,
    category_name: "Обучение безопасности",
    category_slug: "safety-training"
  }
];

const mockCategories = [
  { id: 1, name: "Стрелковые тренировки", slug: "shooting-training", description: "Индивидуальные и групповые тренировки" },
  { id: 2, name: "Аренда оружия", slug: "weapon-rental", description: "Прокат стрелкового оружия" },
  { id: 3, name: "Обучение безопасности", slug: "safety-training", description: "Курсы по технике безопасности" },
  { id: 4, name: "Сертификация", slug: "certification", description: "Лицензии и сертификаты" }
];

// Тестовые endpoints
app.get('/api/test', (req, res) => {
  res.json({ message: '✅ Сервер работает!', timestamp: new Date() });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Mock данные для услуг
app.get('/api/services', (req, res) => {
  console.log('📦 Запрос на получение услуг');
  const { category, hasDiscount } = req.query;
  
  let filteredServices = mockServices;
  
  if (category) {
    filteredServices = mockServices.filter(service => service.category_slug === category);
  }
  
  if (hasDiscount === 'true') {
    filteredServices = filteredServices.filter(service => service.has_discount);
  }
  
  res.json(filteredServices);
});

app.get('/api/services/categories', (req, res) => {
  console.log('📂 Запрос на получение категорий');
  res.json(mockCategories);
});

// Mock аутентификация
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  console.log('🔐 Попытка входа:', email);
  
  // Простая проверка для демонстрации
  if (email === 'admin@gunstore.com' && password === 'admin123') {
    res.json({
      message: 'Успешный вход',
      token: 'mock-jwt-token-for-admin',
      user: {
        id: 1,
        email: 'admin@gunstore.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        personalDiscount: 0
      }
    });
  } else if (email && password) {
    // Обычный пользователь
    res.json({
      message: 'Успешный вход',
      token: 'mock-jwt-token',
      user: {
        id: 2,
        email: email,
        firstName: 'Тестовый',
        lastName: 'Пользователь',
        role: 'customer',
        personalDiscount: 0
      }
    });
  } else {
    res.status(401).json({ error: 'Неверный email или пароль' });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { email, password, firstName, lastName, phone } = req.body;
  console.log('📝 Регистрация:', email);
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email и пароль обязательны' });
  }
  
  res.json({
    message: 'Пользователь зарегистрирован',
    token: 'mock-jwt-token',
    user: {
      id: Date.now(),
      email: email,
      firstName: firstName || 'Тестовый',
      lastName: lastName || 'Пользователь',
      phone: phone || '',
      role: 'customer',
      personalDiscount: 0
    }
  });
});

// Mock корзина
app.get('/api/cart', (req, res) => {
  res.json({
    items: [],
    summary: {
      totalItems: 0,
      totalPrice: 0,
      discount: 0
    }
  });
});

// Mock записи
app.get('/api/appointments', (req, res) => {
  const mockAppointments = [
    {
      appointment_id: 1,
      user_id: 1,
      service_id: 1,
      appointment_date: '2024-01-15',
      appointment_time: '14:00',
      status: 'confirmed',
      notes: 'Первая тренировка',
      created_at: '2024-01-10T10:00:00Z'
    },
    {
      appointment_id: 2,
      user_id: 1,
      service_id: 2,
      appointment_date: '2024-01-20',
      appointment_time: '16:00',
      status: 'pending',
      notes: '',
      created_at: '2024-01-12T11:30:00Z'
    }
  ];
  res.json(mockAppointments);
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
  console.log('📋 Доступные endpoints:');
  console.log(`   http://localhost:${PORT}/api/test`);
  console.log(`   http://localhost:${PORT}/api/health`);
  console.log(`   http://localhost:${PORT}/api/services`);
  console.log(`   http://localhost:${PORT}/api/services/categories`);
  console.log(`   http://localhost:${PORT}/api/auth/login`);
  console.log(`   http://localhost:${PORT}/api/auth/register`);
  console.log(`   http://localhost:${PORT}/api/cart`);
  console.log(`   http://localhost:${PORT}/api/appointments`);
});