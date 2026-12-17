import { Component } from "../types"
import { useFileData } from "../../hooks/useFileData"
import { Content } from "../pages/Content"

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "1.5rem",
    padding: "1rem 0",
  },
  card: {
    border: "1px solid var(--lightgray)",
    borderRadius: "12px",
    overflow: "hidden",
    background: "var(--light)",
    transition: "transform 0.2s, box-shadow 0.2s",
    display: "flex",
    flexDirection: "column",
  },
  cardHover: {
    transform: "translateY(-4px)",
    boxShadow: "0 12px 24px rgba(0,0,0,0.1)",
  },
  imageWrapper: {
    aspectRatio: "3/4",
    overflow: "hidden",
    background: "var(--lightgray)",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.3s",
  },
  content: {
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  title: {
    fontSize: "1.1rem",
    fontWeight: 600,
    margin: "0 0 0.5rem",
    color: "var(--dark)",
  },
  meta: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.4rem",
    marginBottom: "0.75rem",
  },
  tag: {
    fontSize: "0.75rem",
    padding: "0.2rem 0.6rem",
    borderRadius: "999px",
    background: "var(--highlight)",
    color: "var(--secondary)",
    fontWeight: 500,
  },
  status: {
    fontSize: "0.75rem",
    padding: "0.2rem 0.6rem",
    borderRadius: "999px",
    fontWeight: 600,
  },
  description: {
    fontSize: "0.9rem",
    color: "var(--gray)",
    lineHeight: 1.5,
    marginTop: "auto",
  },
}

function getStatusStyle(status: string) {
  switch (status) {
    case "owned":
      return { background: "rgba(5, 150, 105, 0.15)", color: "#059669" }
    case "wanted":
      return { background: "rgba(37, 99, 235, 0.15)", color: "#2563eb" }
    case "sell":
      return { background: "rgba(220, 38, 38, 0.15)", color: "#dc2626" }
    case "maybe":
      return { background: "rgba(234, 179, 8, 0.15)", color: "#eab308" }
    default:
      return { background: "var(--lightgray)", color: "var(--gray)" }
  }
}

function getFirstImage(content: string): string | null {
  const match = content.match(/!\[\[([^\]]+\.(?:jpg|jpeg|png|webp|gif))\]\]/i)
  return match ? match[1] : null
}

export const WardrobeGallery: Component = () => {
  const { allFiles } = useFileData()
  const wardrobeFiles = allFiles
    .filter((f) => f.slug?.startsWith("02-wardrobe/"))
    .sort((a, b) => (a.frontmatter?.title || "").localeCompare(b.frontmatter?.title || ""))

  return (
    <div style={styles.grid} className="wardrobe-gallery">
      {wardrobeFiles.map((file) => {
        const fm = file.frontmatter || {}
        const image = getFirstImage(file.content || "")
        const statusStyle = getStatusStyle(fm.status)

        return (
          <article key={file.slug} style={styles.card} className="wardrobe-card">
            {image && (
              <div style={styles.imageWrapper}>
                <img
                  src={`/${file.slug.replace(/\/[^/]+$/, "")}/${image}`}
                  alt={fm.title || file.slug}
                  style={styles.image}
                  loading="lazy"
                />
              </div>
            )}
            <div style={styles.content}>
              <h3 style={styles.title}>
                <a href={file.slug} style={{ textDecoration: "none", color: "inherit" }}>
                  {fm.title || file.slug.split("/").pop()?.replace(/-/g, " ")}
                </a>
              </h3>
              <div style={styles.meta}>
                {fm.brand && <span style={styles.tag}>{fm.brand}</span>}
                {fm.category && <span style={styles.tag}>{fm.category}</span>}
                {fm.color && <span style={styles.tag}>{fm.color}</span>}
                {fm.status && (
                  <span style={{ ...styles.status, ...statusStyle }}>{fm.status}</span>
                )}
              </div>
              {fm.description && (
                <p style={styles.description}>{fm.description}</p>
              )}
              {(!fm.description || fm.description.length < 50) && file.content && (
                <p style={styles.description}>
                  {(file.content.replace(/!\[\[.*?\]\]/g, "").trim().slice(0, 120) || "Нет описания")}...
                </p>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}