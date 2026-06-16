'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import styles from './page.module.css';

export const MAJOR_ARCANA = [
  { id: 0, name: 'The Fool', nameKr: '광대', image: '/tarot/00_fool.png', meaning_up: '새로운 시작, 순수함, 모험', meaning_rev: '무모함, 부주의' },
  { id: 1, name: 'The Magician', nameKr: '마법사', image: '/tarot/01_magician.png', meaning_up: '창조력, 의지력, 재능', meaning_rev: '속임수, 재능 낭비' },
  { id: 2, name: 'The High Priestess', nameKr: '여사제', image: '/tarot/02_high_priestess.png', meaning_up: '직관, 신비, 내면의 지혜', meaning_rev: '비밀, 숨겨진 의도' },
  { id: 3, name: 'The Empress', nameKr: '여제', image: '/tarot/03_empress.png', meaning_up: '풍요, 모성, 자연', meaning_rev: '창작의 막힘, 의존' },
  { id: 4, name: 'The Emperor', nameKr: '황제', image: '/tarot/04_emperor.png', meaning_up: '권위, 안정, 리더십', meaning_rev: '독재, 경직' },
  { id: 5, name: 'The Hierophant', nameKr: '교황', image: '/tarot/05_hierophant.png', meaning_up: '전통, 영적 지혜, 가르침', meaning_rev: '독단, 맹목적 신념' },
  { id: 6, name: 'The Lovers', nameKr: '연인', image: '/tarot/06_lovers.png', meaning_up: '사랑, 조화, 선택', meaning_rev: '불균형, 갈등' },
  { id: 7, name: 'The Chariot', nameKr: '전차', image: '/tarot/07_chariot.png', meaning_up: '승리, 의지, 전진', meaning_rev: '방향 상실, 공격성' },
  { id: 8, name: 'Strength', nameKr: '힘', image: '/tarot/08_strength.png', meaning_up: '용기, 인내, 내면의 힘', meaning_rev: '자기 의심, 나약함' },
  { id: 9, name: 'The Hermit', nameKr: '은둔자', image: '/tarot/09_hermit.png', meaning_up: '내면 탐구, 고독, 지혜', meaning_rev: '고립, 외로움' },
  { id: 10, name: 'Wheel of Fortune', nameKr: '운명의 수레바퀴', image: '/tarot/10_wheel.png', meaning_up: '행운, 변화, 전환점', meaning_rev: '불운, 저항' },
  { id: 11, name: 'Justice', nameKr: '정의', image: '/tarot/11_justice.png', meaning_up: '공정, 진실, 균형', meaning_rev: '불공정, 부정직' },
  { id: 12, name: 'The Hanged Man', nameKr: '매달린 사람', image: '/tarot/12_hanged_man.png', meaning_up: '희생, 새로운 관점, 인내', meaning_rev: '지연, 저항' },
  { id: 13, name: 'Death', nameKr: '죽음', image: '/tarot/13_death.png', meaning_up: '변화, 끝과 시작, 변환', meaning_rev: '변화에 대한 저항' },
  { id: 14, name: 'Temperance', nameKr: '절제', image: '/tarot/14_temperance.png', meaning_up: '균형, 조화, 인내', meaning_rev: '불균형, 과잉' },
  { id: 15, name: 'The Devil', nameKr: '악마', image: '/tarot/15_devil.png', meaning_up: '유혹, 집착, 물질주의', meaning_rev: '해방, 속박에서 벗어남' },
  { id: 16, name: 'The Tower', nameKr: '탑', image: '/tarot/16_tower.png', meaning_up: '급변, 붕괴, 깨달음', meaning_rev: '변화 회피, 재난 연기' },
  { id: 17, name: 'The Star', nameKr: '별', image: '/tarot/17_star.png', meaning_up: '희망, 영감, 치유', meaning_rev: '절망, 불신' },
  { id: 18, name: 'The Moon', nameKr: '달', image: '/tarot/18_moon.png', meaning_up: '환상, 직관, 무의식', meaning_rev: '혼란, 두려움 극복' },
  { id: 19, name: 'The Sun', nameKr: '태양', image: '/tarot/19_sun.png', meaning_up: '기쁨, 성공, 활력', meaning_rev: '우울, 자만' },
  { id: 20, name: 'Judgement', nameKr: '심판', image: '/tarot/20_judgement.png', meaning_up: '부활, 각성, 결단', meaning_rev: '자기 비난, 후회' },
  { id: 21, name: 'The World', nameKr: '세계', image: '/tarot/21_world.png', meaning_up: '완성, 성취, 통합', meaning_rev: '미완성, 지연' },
];

export default function DrawPage() {
  const [question, setQuestion] = useState('');
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const router = useRouter();

  const handleCardClick = (index: number) => {
    if (selectedCards.includes(index)) {
      setSelectedCards(selectedCards.filter((i) => i !== index));
    } else if (selectedCards.length < 3) {
      setSelectedCards([...selectedCards, index]);
    }
  };

  const submitReading = async () => {
    if (selectedCards.length === 0) return;
    setIsDrawing(true);

    const drawnCards = selectedCards.map(() => {
      const randomCard = MAJOR_ARCANA[Math.floor(Math.random() * MAJOR_ARCANA.length)];
      const isReversed = Math.random() > 0.5;
      return { ...randomCard, isReversed };
    });

    try {
      const payload = {
        question,
        cards: drawnCards,
      };
      
      sessionStorage.setItem('currentReadingPayload', JSON.stringify(payload));
      router.push('/result');
      
    } catch (error) {
      console.error(error);
      setIsDrawing(false);
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          마음을 집중하세요
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          고민을 적고 카드를 3장까지 선택해주세요.
        </motion.p>
      </div>

      <motion.div 
        className={styles.inputGroup}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <textarea
          className={styles.textarea}
          rows={3}
          placeholder="어떤 고민이 있으신가요? (선택사항)"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </motion.div>

      <div className={styles.cardsContainer}>
        {MAJOR_ARCANA.map((card, i) => (
          <motion.div
            key={card.id}
            className={`${styles.cardWrapper} ${selectedCards.includes(i) ? styles.selected : ''}`}
            onClick={() => handleCardClick(i)}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
            whileHover={{ y: selectedCards.includes(i) ? -20 : -10 }}
          >
            <div className={styles.card}>
              <div className={`${styles.cardInner} ${styles.cardBack}`}></div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        className={styles.actionButton}
        disabled={selectedCards.length === 0 || isDrawing}
        onClick={submitReading}
        initial={{ opacity: 0 }}
        animate={{ opacity: selectedCards.length > 0 ? 1 : 0.5 }}
      >
        {isDrawing ? (
          <div className={styles.loader}>
            운명의 수레바퀴를 돌리는 중<span className={styles.dot}></span><span className={styles.dot}></span><span className={styles.dot}></span>
          </div>
        ) : (
          `선택 완료 (${selectedCards.length}/3)`
        )}
      </motion.button>
    </main>
  );
}
