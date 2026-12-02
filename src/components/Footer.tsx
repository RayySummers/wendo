import Link from "next/link";
import styles from "./Footer.module.css";

const footerLinks = [
  { href: "/", label: "首页" },
  { href: "/product", label: "产品" },
  { href: "/about", label: "关于" },
  { href: "/contact", label: "联系我们" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <Link href="/" className={styles.brand} aria-label="文渡 Wendo 首页">
            <img
              src="/wendo_logo_vectorized.svg"
              alt=""
              aria-hidden="true"
              width={26}
              height={26}
              className={styles.brandIcon}
            />
            <span className={styles.brandName}>文渡 Wendo</span>
          </Link>

          {/* 文案占位：slogan 具体措辞待定（Ray, 2026-12-02） */}
          <p className={styles.tagline}>
            <span className={styles.taglineEn}>Where Words Warm the World</span>
            <span className={styles.taglineZh}>让出海有温度</span>
          </p>
        </div>

        <nav className={styles.nav} aria-label="页脚导航">
          <ul className={styles.linkList}>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 备案号占位：正式备案号与链接待定 */}
        <p className={styles.meta}>
          <span>© 2026 文渡 Wendo</span>
          <span className={styles.sep} aria-hidden="true">
            ·
          </span>
          <span>粤ICP备XXXXXXXX号</span>
        </p>
      </div>
    </footer>
  );
}
