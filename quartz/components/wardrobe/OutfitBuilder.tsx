import { Component } from "../types"
import { useFileData } from "../../hooks/useFileData"
import { useState } from "react"

const styles = {
  container: {
    padding: "1rem 0",
  },
  section: {
    marginBottom: "2rem",
  },
  sectionTitle: {
    fontSize: "1.1rem",
    fontWeight: 700,
    marginBottom: "1rem",
    color: "var(--dark)",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "0.75rem",
  },
  item: {
    border: "2px solid transparent",
    borderRadius: "10px",
    overflow: "hidden",
    background: "var(--light)",
    cursor: "pointer",
    transition: "border-color 0.2s, transform 0.2s",
    position: "relative",
  },
  itemSelected: {
    borderColor: "var(--secondary)",
    transform: "scale(1.02)",
  },
  itemImage: {
    aspectRatio: "3/4",
    objectFit: "cover",
    width: "100%",
  },
  itemLabel: {
    padding: "0.5rem",
    fontSize: "0.8rem",
    fontWeight: 500,
    textAlign: "center",
    color: "var(--dark)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  outfitPreview: {
    display: "flex",
    gap: "0.5rem",
    flexWrap: "wrap",
    alignItems: "center",
    padding: "1rem",
    background: "var(--lightgray)",
    borderRadius: "12px",
    minHeight: "140px",
  },
  outfitSlot: {
    width: "80px",
    height: "106px",
    border: "2px dashed var(--gray)",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--light)",
    position: "relative",
    fontSize: "0.7rem",
    color: "var(--gray)",
  },
  outfitSlotFilled: {
    borderStyle: "solid",
    borderColor: "var(--secondary)",
  },
  outfitItem: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "6px",
  },
  removeBtn: {
    position: "absolute",
    top: "-8px",
    right: "-8px",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    background: "#dc2626",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  actions: {
    display: "flex",
    gap: "0.75rem",
    marginTop: "1rem",
    flexWrap: "wrap",
  },
  btn: {
    padding: "0.6rem 1.2rem",
    borderRadius: "8px",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "0.9rem",
  },
  btnPrimary: {
    background: "var(--secondary)",
    color: "white",
  },
  btnSecondary: {
    background: "var(--lightgray)",
    color: "var(--dark)",
  },
}

const CATEGORIES = [
  { key: "outerwear", label: "🧥 Верхняя одежда", icon: "🧥" },
  { key: "sweaters", label: "🧶 Свитеры/Худи", icon: "🧶" },
  { key: "t-shirts", label: "👕 Футболки/Лонгсливы", icon: "👕" },
  { key: "pants", label: "👖 Штаны/Джинсы", icon: "👖" },
  { key: "shoes", label: "👟 Обувь", icon: "👟" },
  { key: "accessories", label: "🎩 Аксессуары", icon: "🎩" },
]

function getFirstImage(content: string): string | null {
  const match = content.match(/!\[\[([^\]]+\.(?:jpg|jpeg|png|webp|gif))\]\]/i)
  return match ? match[1] : null
}

export const OutfitBuilder: Component = () => {
  const { allFiles } = useFileData()
  const [selected, setSelected] = useState<Record<string, string>>({})

  const ownedFiles = allFiles.filter(
    (f) => f.slug?.startsWith("02-wardrobe/") && f.frontmatter?.status === "owned"
  )

  const itemsByCategory = CATEGORIES.reduce((acc, cat) => {
    acc[cat.key] = ownedFiles.filter((f) => {
      const catFromPath = f.slug?.split("/")[2]?.replace(".md", "")
      return catFromPath === cat.key || f.frontmatter?.category === cat.key
    })
    return acc
  }, {} as Record<string, typeof ownedFiles>)

  const toggleItem = (category: string, slug: string) => {
    setSelected((prev) => {
      const next = { ...prev }
      if (next[category] === slug) {
        delete next[category]
      } else {
        next[category] = slug
      }
      return next
    })
  }

  const clearOutfit = () => setSelected({})

  const exportOutfit = () => {
    const outfit = CATEGORIES.map((cat) => {
      const slug = selected[cat.key]
      const file = ownedFiles.find((f) => f.slug === slug)
      return file ? { category: cat.key, title: file.frontmatter?.title, slug } : null
    }).filter(Boolean)
    const data = JSON.stringify(outfit, null, 2)
    const blob = new Blob([data], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `outfit-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div style={styles.container} className="outfit-builder">
      <div style={styles.outfitPreview}>
        {CATEGORIES.map((cat) => {
          const slug = selected[cat.key]
          const file = ownedFiles.find((f) => f.slug === slug)
          const image = file ? getFirstImage(file.content || "") : null
          const isFilled = !!slug

          return (
            <div
              key={cat.key}
              style={{
                ...styles.outfitSlot,
                ...(isFilled ? styles.outfitSlotFilled : {}),
              }}
            >
              <span>{cat.icon} {cat.label}</span>
              {isFilled && image && (
                <img
                  src={`/${slug.replace(/\/[^/]+$/, "")}/${image}`}
                  alt={file.frontmatter?.title || ""}
                  style={styles.outfitItem}
                />
              )}
              {isFilled && (
                <button
                  style={styles.removeBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleItem(cat.key, slug)
                  }}
                  aria-label={`Убрать ${cat.label}`}
                >
                  ×
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div style={styles.actions}>
        <button style={{ ...styles.btn, ...styles.btnSecondary }} onClick={clearOutfit}>
          Очистить набор
        </button>
        <button style={{ ...styles.btn, ...styles.btnPrimary }} onClick={exportOutfit} disabled={Object.keys(selected).length === 0}>
          Экспорт JSON
        </button>
      </div>

      <hr style={{ margin: "2rem 0", borderColor: "var(--lightgray)" }} />

      {CATEGORIES.map((cat) => (
        <div key={cat.key} style={styles.section}>
          <h3 style={styles.sectionTitle}>{cat.icon} {cat.label} ({itemsByCategory[cat.key]?.length || 0})</h3>
          <div style={styles.grid}>
            {itemsByCategory[cat.key]?.map((file) => {
              const fm = file.frontmatter || {}
              const image = getFirstImage(file.content || "")
              const isSelected = selected[cat.key] === file.slug

              return (
                <div
                  key={file.slug}
                  style={{
                    ...styles.item,
                    ...(isSelected ? styles.itemSelected : {}),
                  }}
                  onClick={() => toggleItem(cat.key, file.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && toggleItem(cat.key, file.slug)}
                >
                  {image && <img src={`/${file.slug.replace(/\/[^/]+$/, "")}/${image}`} alt="" style={styles.itemImage} loading="lazy" />}
                  <div style={styles.itemLabel}>{fm.title || file.slug.split("/").pop()?.replace(/-/g, " ")}</div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}