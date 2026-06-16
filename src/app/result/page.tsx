'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import styles from './page.module.css';

interface TarotCard {
  id: number;
  name: string;
  nameKr?: string;
  image?: string;
  isReversed: boolean;
  meaning_up: string;
  meaning_rev: string;
}

interface ReadingPayload {
  question: string;
  cards: TarotCard[];
}

export default function ResultPage() {
  const [payload, setPayload] = useState<ReadingPayload | null>(null);
  const [reading, setReading] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchReading = async (data: ReadingPayload) => {
      try {
        const response = await fetch('/api/tarot', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        const result = await response.json();
        
        if (response.ok) {
          simulateTyping(result.reading);
        } else {
          setReading(result.error || '잼민이가 지금 바쁩니다. 나중에 다시 시도해주세요.');
          setIsLoading(false);
        }
      } catch (error) {
        console.error(error);
        setReading('우주의 기운을 불러오는데 실패했습니다.');
        setIsLoading(false);
      }
    };

    const simulateTyping = (text: string) => {
      let i = 0;
      setReading('');
      setIsLoading(false);
      
      const interval = setInterval(() => {
        setReading((prev) => prev + text.charAt(i));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 20); // Typing speed
    };

    const stored = sessionStorage.getItem('currentReadingPayload');
    if (stored) {
      const parsed = JSON.parse(stored) as ReadingPayload;
      setTimeout(() => setPayload(parsed), 0);
      fetchReading(parsed);
    } else {
      router.push('/draw');
    }
  }, [router]);

  if (!payload) return null;

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          당신의 점괘
        </motion.h1>
      </div>

      <div className={styles.cardsDisplay}>
        {payload.cards.map((card, index) => (
          <motion.div
            key={index}
            className={styles.cardItem}
            initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: index * 0.3, duration: 0.8 }}
          >
            <div className={`${styles.card} ${card.isReversed ? styles.cardReversed : ''}`}>
              {card.image ? (
                <img 
                  src={card.image} 
                  alt={card.name}
                  className={styles.cardImage}
                />
              ) : (
                <span className={styles.cardName}>{card.name}</span>
              )}
            </div>
            <div style={{ textAlign: 'center' }}>
              <p className={styles.cardNameLabel}>{card.nameKr || card.name}</p>
              <p style={{ fontWeight: 'bold' }}>{card.isReversed ? '역방향' : '정방향'}</p>
              <p className={styles.cardMeaning}>
                {card.isReversed ? card.meaning_rev : card.meaning_up}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className={styles.readingBox}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <h2 className={styles.readingTitle}>
          <Sparkles size={24} color="#eab308" />
          잼민 마스터의 해석
        </h2>
        
        {isLoading ? (
          <div className={styles.loaderContainer}>
            <div className={styles.crystalBall}></div>
            <p>우주의 기운을 모아 해석 중입니다...</p>
          </div>
        ) : (
          <div className={styles.readingContent}>
            {reading}
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
      >
        <Link href="/" className={styles.button}>
          다시 하기
        </Link>
      </motion.div>
    </main>
  );
}
