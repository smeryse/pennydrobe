import { Component } from "../types"
import { useFileData } from "../../hooks/useFileData"

const styles = {
  kanban: {
    display: "flex",
    gap: "1rem",
    overflowX: "auto",
    padding: "1rem 0",
    minHeight: "500px",
  },
  column: {
    flex: "1 0 300px",
    minWidth: "280px",
    background: "var(--lightgray)",
    borderRadius: "12px",
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    fontSize: "1rem",
    fontWeight: 700,
    marginBottom: "1rem",
    paddingBottom: "0.5rem",
    borderBottom: "2px solid var(--secondary)",
    color: "var(--dark)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  count: {
    fontSize: "0.75rem",
    fontWeight: 500,
    background: "var(--highlight)",
    color: "var(--secondary)",
    padding: "0.15rem 0.5rem",
    borderRadius: "999px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  item: {
    background: "var(--light)",
    border: "1px solid var(--lightgray)",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
    transition: "box-shadow 0.2s",
  },
  itemTitle: {
    fontWeight: 600,
    color: "var(--dark)",
    fontSize: "0.95rem",
  },
  itemMeta: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.3rem",
    fontSize: "0.7rem",
  },
  itemTag: {
    padding: "0.1rem 0.4rem",
    borderRadius: "999px",
    background: "var(--highlight)",
    color: "var(--secondary)",
    fontWeight: 500,
  },
  itemPrice: {
    fontWeight: 700,
    color: "#059669",
    fontSize: "0.85rem",
  },
  empty: {
    color: "var(--gray)",
    fontSize: "0.85rem",
    fontStyle: "italic",
    textAlign: "center",
    padding: "2rem",
  },
}

const COLUMNS = [
  { key: "03-shopping/wanted", title: "🎯 Хочу", color: "#2563eb" },
  { key: "03-shopping/ozon", title: "📦 Ozon", color: "#eab308" },
  { key: "03-shopping/avito", title: "🔄 Avito", color: "#8b5cf6" },
  { key: "03-shopping/other", title: "📝 Прочее", color: "#64748b" },
]

function getFirstImage(content: string): string | null {
  const match = content.match(/!\[\[([^\]]+\.(?:jpg|jpeg|png|webp|gif))\]\]/i)
  return match ? match[1] : null
}

export const ShoppingKanban: Component = () => {
  const { allFiles } = useFileData()

  return (
    <div style={styles.kanban} className="shopping-kanban">
      {COLUMNS.map(({ key, title, color }) => {
        const items = allFiles
          .filter((f) => f.slug?.startsWith(key))
          .sort((a, b) => (a.frontmatter?.title || "").localeCompare(b.frontmatter?.title || ""))

        return (
          <div key={key} style={styles.column}>
            <div style={{ ...styles.header, borderBottomColor: color }}>
              {title}
              <span style={styles.count}>{items.length}</span>
            </div>
            <ul style={styles.list}>
              {items.length === 0 ? (
                <li style={styles.empty}>Пусто</li>
              ) : (
                items.map((file) => {
                  const fm = file.frontmatter || {}
                  const image = getFirstImage(file.content || "")

                  return (
                    <li key={file.slug} style={styles.item}>
                      <a href={file.slug} style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                        <span style={styles.itemTitle}>{fm.title || file.slug.split("/").pop()?.replace(/-/g, " ")}</span>
                        <div style={styles.itemMeta}>
                          {fm.brand && <span style={styles.itemTag}>{fm.brand}</span>}
                          {fm.category && <span style={styles.itemTag}>{fm.category}</span>}
                          {fm.color && <span style={styles.itemTag}>{fm.color}</span>}
                          {fm.price && <span style={styles.itemPrice}>{fm.price} ₽</span>}
                        </div>
                        {image && (
                          <img
                            src={`/${file.slug.replace(/\/[^/]+$/, "")}/${image}`}
                            alt={fm.title || ""}
                            style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", borderRadius: "6px" }}
                            loading="lazy"
                          />
                        )}
                      </a>
                    </li>
                  )
                })
              )}
            </ul>
          </div>
        )
      })}
    </div>
  )
}