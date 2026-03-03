'use client';

import Image from 'next/image';
import Link from 'next/link';
import heroIllustration from '@/assets/hero-illustration.png';

const HeroCard = () => {
  const steps = [
    {
      number: 1,
      title: 'Upload PDF',
      description: 'Add your book file',
    },
    {
      number: 2,
      title: 'AI Processing',
      description: 'We analyze the content',
    },
    {
      number: 3,
      title: 'Voice Chat',
      description: 'Discuss with AI',
    },
  ];

  return (
    <section className='wrapper  mb-10 md:mb-16'>
      <div className="library-hero-card">
        <div className="library-hero-content">
          {/* Left: Text and CTA */}
          <div className="library-hero-text">
            <h1 className="library-hero-title">Your Library</h1>
            <p className="library-hero-description">
              Convert your books into interactive AI conversations. Listen, learn, and discuss your
              favorite reads.
            </p>
            <Link href="/books/new" className="library-cta-primary">
              <span>+</span> Add new book
            </Link>
          </div>

          {/* Center: Illustration */}
          <div className="library-hero-illustration">
            <Image
              src={heroIllustration}
              alt="Vintage books and globe"
              width={300}
              height={250}
              priority
            />
          </div>

          <div className="library-hero-illustration-desktop">
            <Image
              src={heroIllustration}
              alt="Vintage books and globe"
              width={400}
              height={300}
              priority
            />
          </div>

          {/* Right: Steps Card */}
          <div className="library-steps-card">
            <ol className="space-y-4">
              {steps.map((step) => (
                <li key={step.number} className="library-step-item">
                  <div className="library-step-number">{step.number}</div>
                  <div>
                    <p className="library-step-title">{step.title}</p>
                    <p className="library-step-description">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
  </section>
  );
};

export default HeroCard;
