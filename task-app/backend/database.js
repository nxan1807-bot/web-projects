const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database('./zodiac.db')

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS zodiac (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      birthdate TEXT NOT NULL,
      zodiac_sign TEXT NOT NULL,
      prediction TEXT NOT NULL
    )
  `)

  db.run(`
    INSERT INTO zodiac (name, birthdate, zodiac_sign, prediction)
    VALUES 
    ('Алексей', '2003-04-15', 'Овен', 'Сегодня отличный день для новых начинаний.'),
    ('Мария', '2002-07-22', 'Рак', 'Стоит уделить внимание близким людям.'),
    ('Дмитрий', '2003-11-05', 'Скорпион', 'Возможны неожиданные предложения.')
  `)
})

module.exports = db