import { DecoderText } from '~/components/decoder-text';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { baseMeta } from '~/utils/meta';
import styles from './achievements.module.css';

export const meta = () =>
  baseMeta({
    title: 'Achievements',
    description: 'Achievements of Aastha Gupta.',
  });

export default function Achievements() {
  return (
    <Section className={styles.achievements}>
      <Heading className={styles.title} level={3} as="h1">
        <DecoderText text="Achievements" start delay={300} />
      </Heading>
    </Section>
  );
}
