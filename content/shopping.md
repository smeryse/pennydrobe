---
title: Шоппинг-лист
description: "Канбан-доска желаемой одежды: Ozon, Avito, Wishlist"
---

# 🎯 Шоппинг-лист

Интерактивная канбан-доска для отслеживания желаемых покупок.

---

## Статистика желаемого

| Колонка | Количество | Примерная сумма |
|---------|-----------|-----------------|
| 🎯 Хочу | `= this.wantedCount` | `= this.wantedSum` ₽ |
| 📦 Ozon | `= this.ozonCount` | `= this.ozonSum` ₽ |
| 🔄 Avito | `= this.avitoCount` | `= this.avitoSum` ₽ |
| 📝 Прочее | `= this.otherCount` | `= this.otherSum` ₽ |

---

## Быстрые фильтры

- [[tags/wanted|🎯 Всё со статусом "wanted"]]
- [[tags/ozon|📦 Всё из Ozon]]
- [[tags/avito|🔄 Всё из Avito]]

---

## Советы

1. **Добавляй ссылки** — в описании вещи указывай URL магазина
2. **Ставь цену** — поле `price` в frontmatter помогает считать бюджет
3. **Сезонность** — тег `season: [spring, autumn]` покажет, когда актуально
4. **Приоритеты** — используй `priority: high/medium/low` в frontmatter