import styles from './About.module.css'

export default function About({ isDark }: { isDark: boolean }) {
  return (
    <section id="about" className={`${styles.about} ${isDark ? styles.dark : ''}`}>
      <div className={styles.inner}>
        <span className={styles.sectionNum}>01</span>
        <h2 className={styles.heading}>About Me</h2>

        <div className={styles.body}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatar}>
              <img src="/images/me.jpg" alt="Keisuke" className={styles.avatarImg} />
            </div>
          </div>

          <div className={styles.textCol}>
            <p className={styles.greeting}>はじめまして！</p>
            <p className={styles.desc}>
              Web開発やUnityを使ったVR開発などを行っています。<br />
              1年間ワーキングホリデーでオーストラリアに住んでいました。<br />
              今はいろいろ学んで作りたいものを実装できる技術力を身につけれるように取り組んでいます。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
