module.exports = {
  name: 'Сергей Захаров',
  givenName: 'Сергей',
  familyName: 'Захаров',
  mistypedFamilyName: 'Pf[fhjd',
  city: 'Санкт-Петербург, Россия',
  focus: 'Математик / программист',
  about: 'Олимпиадник по математике и информатике. Учусь в НИУ ВШЭ СПб, занимаюсь математикой и бекенд-разработкой.',
  en: {
    name: 'Sergey Zakharov', givenName: 'Sergey', familyName: 'Zakharov', mistypedFamilyName: 'Яфлрфкщм',
    city: 'St. Petersburg, Russia', focus: 'Mathematician / Programmer',
    about: 'I compete in mathematics and computer science olympiads. I study at HSE University in St. Petersburg and work on mathematics and backend development.'
  },
  contacts: [
    { title: 'Telegram', text: '@raretet_11', href: 'https://t.me/raretet_11' },
    { title: 'GitHub', text: 'Raretet11', href: 'https://github.com/Raretet11' }
  ],
  skills: {
    languages: ['Kotlin', 'Java', 'Python', 'C++'],
    tools: ['Kafka', 'PostgreSQL', 'Spring', 'OpenSearch', 'YDB', 'Docker', 'OpenTelemetry', 'Redis', 'Meilisearch', 'S3', 'MiniO', 'Swagger', 'Userver', 'CI/CD'],
    topics: ['Математика', 'Алгоритмы']
  },
  experience: [
    {
      name: 'Т-Банк', role: 'Kotlin Backend Junior+ in T-Bank Customer Experience Evolution',
      dates: 'Фев 2026 — Июль 2026', city: 'Санкт-Петербург, Россия',
      bullets: [
        'Перевел весь бекенд (в т. ч. все данные) на новый сервер',
        'Реализовал интеграцию с Kafka и новым сервисом уведомлений при помощи паттерна Outbox',
        'Реализовал часть внутреннего сервиса для баг-репорта (Kafka+postgres)'
      ],
      tags: ['Kotlin', 'Kora', 'Kafka', 'PostgreSQL', 'Outbox'],
      en: {
        name: 'T-Bank', dates: 'Feb 2026 — Jul 2026', city: 'St. Petersburg, Russia',
        bullets: [
          'Migrated the entire backend and its data to a new server',
          'Integrated Kafka and a new notification service using the Outbox pattern',
          'Implemented part of an internal bug reporting service using Kafka and PostgreSQL'
        ]
      }
    },
    {
      name: 'Yandex', role: 'Java Backend Intern in Yandex AI Assistants',
      dates: 'Июнь 2025 — Сен 2025', city: 'Санкт-Петербург, Россия',
      bullets: [
        'Провел комплексное тестирование OpenSearch и YDB в контексте RAG',
        'Реализовал сервис на Java для OpenSearch, использовался Spring, Docker, OpenSearch, Opentelemetry',
        'Разработал алгоритм быстрого удаления данных из Redis'
      ],
      tags: ['Java', 'Spring', 'OpenSearch', 'YDB', 'RAG', 'Docker', 'OpenTelemetry', 'Redis'],
      en: {
        dates: 'Jun 2025 — Sep 2025', city: 'St. Petersburg, Russia',
        bullets: [
          'Tested OpenSearch and YDB for retrieval-augmented generation (RAG)',
          'Built a Java service for OpenSearch using Spring, Docker, and OpenTelemetry',
          'Developed an algorithm for fast data deletion from Redis'
        ]
      }
    },
    {
      name: 'VK', role: 'Python Backend Intern in VK Maps',
      dates: 'Июнь 2024 — Август 2024', city: 'Санкт-Петербург, Россия',
      bullets: [
        'Разработал сервис асинхронного парсинга гео-данных на python, реализовал его в VK Maps',
        'Участвовал в написании алгоритма для фильтрации большого объема текста на запрещенные слова, реализовал продовую версию Ахо-Корасика',
        'Участвовал в поддержке CI/CD для VK Maps'
      ],
      tags: ['Python', 'Django', 'Ахо-Корасик', 'CI/CD'],
      en: {
        dates: 'Jun 2024 — Aug 2024', city: 'St. Petersburg, Russia',
        bullets: [
          'Built and integrated an asynchronous geodata parsing service in Python for VK Maps',
          'Helped develop an algorithm for filtering prohibited words at scale and implemented a production version of Aho–Corasick',
          'Helped maintain CI/CD for VK Maps'
        ]
      }
    }
  ],
  projects: [
    {
      name: 'Бекенд платформы организации p2p образования',
      link: 'https://github.com/Raretet11/unimatch',
      summary: 'Проект написан на Java с помощью Spring, дает доступ к API по правилам REST, используется: Postgres в качестве базы данных, Meilisearch, S3 (MiniO), Docker, Swagger, JWT для регистрации, Resilience4j и стек PGL (Grafana, Loki, Prometheus) для наблюдаемости',
      tags: ['Java', 'Spring', 'REST', 'PostgreSQL', 'Meilisearch', 'S3', 'MiniO', 'Docker', 'Swagger', 'JWT', 'Resilience4j', 'PGL', 'Grafana', 'Loki', 'Prometheus'],
      en: {
        name: 'Backend for a peer-to-peer education platform',
        summary: 'A Java and Spring project exposing a REST API. It uses PostgreSQL, Meilisearch, S3 (MinIO), Docker, Swagger, JWT for registration, Resilience4j, and a PGL stack (Grafana, Loki, Prometheus) for observability.'
      }
    },
    {
      name: 'Тестирующая система',
      link: 'https://github.com/Raretet11/most-test-system',
      summary: 'Проект написан на C++ с помощью фреймворка Userver, это архив задач с встроенной тестирующей системой, предназначенной для проверки решений пользователей, для хранения данных используется база данных Postgres, для сборки проекта используется Docker, API сервиса написано по правилам REST',
      tags: ['C++', 'Userver', 'PostgreSQL', 'Docker', 'REST'],
      en: {
        name: 'Programming problem judging system',
        summary: 'A C++ project using the Userver framework. It provides a problem archive and an integrated judge that checks user submissions. It stores data in PostgreSQL, builds with Docker, and exposes a REST API.'
      }
    },
    {
      name: 'Задача о надстроке',
      link: 'https://github.com/Raretet11/SCS',
      summary: 'В рамках математической смены Сириуса занимался исследованием еще не решенной задачи о надстроке, в результате получил несколько теорем, которые упрощают понимание общей задачи',
      tags: ['Математика', 'Алгоритмы'],
      en: {
        name: 'Superstring problem',
        summary: 'During a mathematics program at Sirius, I investigated an open problem about superstrings and proved several theorems that make the general problem easier to understand.'
      }
    },
    {
      name: 'Задача о справедливом дележе',
      summary: 'Статья',
      status: 'IN PROGRESS',
      tags: ['Математика', 'Алгоритмы'],
      en: { name: 'Fair division problem', summary: 'Article' }
    }
  ],
  awards: [
    { year: 2026, name: 'Конкурс Маяки Сбербанк', result: 'Победитель конкурса Маяки', en: { name: 'Sberbank Mayaki competition', result: 'Winner' } },
    { year: 2025, name: 'Стипендиант Т-Банк', result: 'Победитель конкурса стипендий по треку IT-разработки', en: { name: 'T-Bank scholarship', result: 'Winner, software development track' } },
    { year: 2024, name: 'Всероссийская олимпиада «Технокубок»', result: 'Диплом II степени', en: { name: 'Technocup National Olympiad', result: 'Second-degree diploma' } },
    { year: 2024, name: 'Всероссийская олимпиада по информатике СПбГУ', result: 'Диплом II степени', en: { name: 'St. Petersburg State University National Informatics Olympiad', result: 'Second-degree diploma' } },
    { year: 2024, name: 'Всероссийская олимпиада по информатике РуКод', result: 'Диплом I степени', en: { name: 'RuCode National Informatics Olympiad', result: 'First-degree diploma' } },
    { year: 2024, name: 'Всероссийская олимпиада по ИИ', result: 'Участник', en: { name: 'National AI Olympiad', result: 'Participant' } },
    { year: 2023, name: 'Всероссийская олимпиада «Технокубок»', result: 'Диплом I степени', en: { name: 'Technocup National Olympiad', result: 'First-degree diploma' } },
    { year: 2023, name: 'Всероссийская олимпиада по информатике «Всесиб»', result: 'Диплом III степени', en: { name: 'Vsesib National Informatics Olympiad', result: 'Third-degree diploma' } }
  ],
  education: [
    {
      name: 'Высшая Школа Экономики в Санкт-Петербурге',
      summary: 'Прикладная математика и информатика; GPA: 7.75/10.00',
      city: 'Санкт-Петербург, Россия', dates: 'Сен 2024 — Июнь 2028',
      en: {
        name: 'HSE University, St. Petersburg', summary: 'Applied Mathematics and Computer Science; GPA: 7.75/10.00',
        city: 'St. Petersburg, Russia', dates: 'Sep 2024 — Jun 2028'
      }
    }
  ],
  training: [
    {
      name: 'Курс Effective C++ от Spectral::Technologies',
      summary: 'Курс по углубленному C++ от HFT фонда Spectral',
      city: 'СПб, Россия', dates: 'Фев 2024 — Май 2024', tags: ['C++'],
      en: {
        name: 'Effective C++ course by Spectral::Technologies', summary: 'Advanced C++ course by the Spectral HFT fund',
        city: 'St. Petersburg, Russia', dates: 'Feb 2024 — May 2024'
      }
    },
    {
      name: 'Сириус (x5)',
      summary: '5 раз участвовал в олимпиадных сменах Сириуса по информатике и математике',
      city: 'Сочи, Россия', dates: 'Янв 2020 — Май 2024',
      en: {
        name: 'Sirius (5 programs)', summary: 'Attended five Sirius olympiad programs in computer science and mathematics',
        city: 'Sochi, Russia', dates: 'Jan 2020 — May 2024'
      }
    }
  ]
};
