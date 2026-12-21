import { DecoderText } from '~/components/decoder-text';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Section } from '~/components/section';
import { baseMeta } from '~/utils/meta';
import ieeeMembership from '~/assets/ieee-2026-membership.png';
import oracleCertificate from '~/assets/oracle-ai-database-certificate.png';
import sparkathonCertificate from '~/assets/sparkathon-certificate.png';
import sparkathonPresentationOne from '~/assets/sparkathon-presentation-1.png';
import sparkathonPresentationTwo from '~/assets/sparkathon-presentation-2.png';
import sparkathonPresentationThree from '~/assets/sparkathon-presentation-3.png';
import hackathonRunnersUp from '~/assets/hackathon-runners-up.png';
import firstYearCgpaAward from '~/assets/first-year-cgpa-award.png';
import nasaFinalistVenue from '~/assets/nasa-space-apps-finalist-venue.png';
import nasaSpaceAppsEvent from '~/assets/nasa-space-apps-event.png';
import styles from './achievements.module.css';

export const meta = () =>
  baseMeta({
    title: 'Achievements',
    description: 'Achievements of Aastha Gupta.',
  });

export default function Achievements() {
  return (
    <>
      <Section className={styles.achievements}>
        <div className={styles.header}>
          <Heading className={styles.title} level={3} as="h1">
            <DecoderText text="Achievements" start delay={300} />
          </Heading>
        </div>

        <div className={styles.columns}>
          <section className={styles.column} aria-labelledby="certifications-title">
            <div className={styles.columnHeader}>
              <span className={styles.number}>01</span>
              <Heading level={4} as="h2" id="certifications-title">
                Certifications
              </Heading>
            </div>

            <article className={styles.card}>
              <div className={styles.cardImage}>
                <Image
                  reveal
                  cover
                  src={ieeeMembership}
                  placeholder={ieeeMembership}
                  width={960}
                  height={540}
                  alt="IEEE 2026 Student Membership card"
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.meta}>Professional Membership · 2026</span>
                <Heading level={5} as="h3">
                  IEEE Student Member
                </Heading>
                <p>
                  IEEE 2026 Student Member of the Maharashtra Section, member
                  <strong> #102597112</strong>. My membership is valid through
                  <strong> 31 December 2026</strong> and provides access to IEEE
                  publications, technical communities, conferences, career resources,
                  and student opportunities.
                </p>
              </div>
            </article>

            <article className={styles.card}>
              <div className={styles.cardImage}>
                <Image
                  reveal
                  cover
                  src={oracleCertificate}
                  placeholder={oracleCertificate}
                  width={960}
                  height={540}
                  alt="Oracle AI Database Certified Foundations Associate certificate"
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.meta}>Oracle University · September 2026</span>
                <Heading level={5} as="h3">
                  Oracle AI Database Certified Foundations Associate
                </Heading>
                <p>
                  Earned the Oracle Certified Foundations Associate recognition for
                  the Oracle AI Database certification. This certificate validates my
                  foundational understanding of Oracle AI database concepts and
                  associated technologies.
                </p>
              </div>
            </article>
          </section>

          <section className={styles.column} aria-labelledby="honours-title">
            <div className={styles.columnHeader}>
              <span className={styles.number}>02</span>
              <Heading level={4} as="h2" id="honours-title">
                Awards &amp; Honours
              </Heading>
            </div>

            <article className={styles.card}>
              <div className={styles.cardImage}>
                <Image
                  reveal
                  cover
                  src={sparkathonCertificate}
                  placeholder={sparkathonCertificate}
                  width={960}
                  height={540}
                  alt="Sparkathon Certificate of Appreciation"
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.meta}>Indala Innovation Incubation &amp; Research Centre · 20/03/2026</span>
                <Heading level={5} as="h3">
                  Sparkathon — Selected Participant
                </Heading>
                <p>
                  Selected for Sparkathon, a pitching and presentation competition,
                  during the first semester of my first year. I participated as a solo
                  participant under the Indala Innovation Incubation &amp; Research
                  Centre and received a Certificate of Appreciation.
                </p>
              </div>
              <div className={styles.gallery} aria-label="Sparkathon presentation photos">
                {[sparkathonPresentationOne, sparkathonPresentationTwo, sparkathonPresentationThree].map(
                  (photo, index) => (
                    <Image
                      key={photo}
                      reveal
                      cover
                      src={photo}
                      placeholder={photo}
                      width={640}
                      height={360}
                      alt={`Aastha presenting at Sparkathon ${index + 1}`}
                    />
                  )
                )}
              </div>
            </article>

            <article className={styles.card}>
              <div className={styles.cardImage}>
                <Image
                  reveal
                  cover
                  src={hackathonRunnersUp}
                  placeholder={hackathonRunnersUp}
                  width={960}
                  height={720}
                  alt="Aastha and team holding runners up position prize"
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.meta}>First Year · Second Semester</span>
                <Heading level={5} as="h3">
                  First Hackathon — Runners Up
                </Heading>
                <p>
                  Led my team to the runners up position in my first-ever hackathon
                  during the second semester of my first year. The achievement marked
                  my first team leadership and competitive innovation milestone.
                </p>
              </div>
            </article>

            <article className={styles.card}>
              <div className={styles.cardImage}>
                <Image
                  reveal
                  cover
                  src={firstYearCgpaAward}
                  placeholder={firstYearCgpaAward}
                  width={960}
                  height={720}
                  alt="Aastha receiving third position award with 9.31 CGPA"
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.meta}>First Year · Academic Excellence</span>
                <Heading level={5} as="h3">
                  Third Position with 9.31 CGPA
                </Heading>
                <p>
                  Secured third position in my first year with a <strong>9.31 CGPA</strong>,
                  recognizing consistent academic performance and dedication to learning.
                </p>
              </div>
            </article>

            <article className={styles.card}>
              <div className={`${styles.cardImage} ${styles.portraitImage}`}>
                <Image
                  reveal
                  src={nasaFinalistVenue}
                  placeholder={nasaFinalistVenue}
                  width={640}
                  height={960}
                  alt="Aastha at Sandip University during the NASA Space Apps Challenge"
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.meta}>Second Year · NASA Space Apps Challenge 2025</span>
                <Heading level={5} as="h3">
                  Global Finalist — NASA Space Apps Challenge
                </Heading>
                <p>
                  Led my team to become finalists in the NASA International Space Apps
                  Challenge 2025 at Sandip University, Nashik. The challenge brought
                  together teams to develop innovative solutions to real-world
                  challenges using NASA data.
                </p>
              </div>
              <div
                className={`${styles.gallery} ${styles.singlePhotoGallery}`}
                aria-label="NASA Space Apps Challenge photos"
              >
                <Image
                  reveal
                  cover
                  src={nasaSpaceAppsEvent}
                  placeholder={nasaSpaceAppsEvent}
                  width={640}
                  height={480}
                  alt="NASA Space Apps Challenge event setup"
                />
              </div>
            </article>
          </section>
        </div>

        <aside className={styles.closingNote}>
          <span className={styles.meta}>Beyond the milestones</span>
          <p>
            I have led teams to finalist positions in national and international
            hackathons, and have also contributed to my college community as an event
            coordinator.
          </p>
        </aside>
      </Section>
      <Footer />
    </>
  );
}
