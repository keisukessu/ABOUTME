import React from 'react'
import styles from './Hobbies.module.css'

interface HobbyCard {
  title: string
  desc: React.ReactNode
  image: string
  /** Frame color around the text area */
  color: string
  /** object-position for narrow frames (mobile crops the 2:1 image from the center by default) */
  imagePosition?: string
}

const hobbies: HobbyCard[] = [
  {
    title: '運動',
    color: '#43a047',
    desc: <>小学校から高校までサッカーをしていました。<br />体を動かすことが好きで、今はよくランニングをしています。</>,
    image: '/images/soccer.jpg',
  },
  {
    title: '筋トレ',
    color: '#8a8f98',
    desc: <>家でダンベルや自重を使って筋トレをしています。</>,
    image: '/images/training.jpg',
    imagePosition: '85% center',
  },
  {
    title: '旅行',
    color: '#3b82f6',
    desc: <>旅行に行くのが好きです。<br />海外もいろんなとこに行ってみたいです。</>,
    image: '/images/trip.jpg',
  },
  {
    title: 'ゲーム',
    color: '#22b8cf',
    desc: <>友達とスマブラをして遊んでいます。<br />ポケモン、スプラトゥーン、モンハンも好きです。</>,
    image: '/images/game.jpg',
  },
  {
    title: 'アニメ',
    color: '#fb8c00',
    desc: <>王道系を見ることが多いです。見始めると一気見しちゃいます。</>,
    image: '/images/anime.jpg',
  },
  {
    title: '競馬',
    color: '#e53935',
    desc: <>2022年の有馬記念を見てから競馬が好きになりました。ときどき競馬場に観戦しに行ってます。</>,
    image: '/images/keiba.jpg',
    imagePosition: '40% center',
  },
]

export default function Hobbies({ isDark }: { isDark: boolean }) {
  return (
    <section id="hobbies" className={`${styles.hobbies} ${isDark ? styles.dark : ''}`}>
      <div className={styles.inner}>
        <aside className={styles.sidebar}>
          <span className={styles.sectionNum}>02</span>
          <h2 className={styles.heading}>My Hobbies</h2>
        </aside>

        <div className={styles.grid}>
          {hobbies.map((h) => (
            <div key={h.title} className={styles.card} style={{ '--card-border': h.color } as React.CSSProperties}>
              <div className={styles.cardImage}>
                <img
                  src={h.image}
                  alt={h.title}
                  className={styles.cardImg}
                  style={h.imagePosition ? { objectPosition: h.imagePosition } : undefined}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{h.title}</h3>
                <p className={styles.cardDesc}>{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
