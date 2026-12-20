import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Icon } from '~/components/icon';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { socialLinks } from '~/layouts/navbar/nav-data';
import { baseMeta } from '~/utils/meta';
import styles from './contact.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Contact',
    description: 'Contact Aastha by phone, email, GitHub, or LinkedIn.',
  });
};

const contactDetails = [
  { label: 'Phone', value: '+91 8591717067', href: 'tel:+918591717067', icon: 'phone' },
  {
    label: 'Email',
    value: 'aasthagupta5570@gmail.com',
    href: 'mailto:aasthagupta5570@gmail.com',
    icon: 'email',
  },
];

export const Contact = () => (
  <Section className={styles.contact}>
    <div className={styles.content}>
      <Heading className={styles.title} level={3} as="h1">
        <DecoderText text="Contact me" start delay={300} />
      </Heading>
      <Divider className={styles.divider} />
      <div className={styles.details}>
        {contactDetails.map(({ label, value, href, icon }) => (
          <div className={styles.detail} key={label}>
            <Text className={styles.label} size="s" as="span">
              {label}
            </Text>
            <a className={styles.value} href={href}>
              <Icon className={styles.icon} icon={icon} />
              <span>{value}</span>
            </a>
          </div>
        ))}
        {socialLinks.map(({ label, url, icon }) => (
          <div className={styles.detail} key={label}>
            <Text className={styles.label} size="s" as="span">
              {label}
            </Text>
            <Link className={styles.value} href={url}>
              <Icon className={styles.icon} icon={icon} />
              {label}
            </Link>
          </div>
        ))}
      </div>
    </div>
  </Section>
);
