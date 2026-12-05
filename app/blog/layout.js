import { SITE_CONFIG } from '@/lib/utils';

export const metadata = {
  title: 'Blog & Exam Preparation Guides | TUTOR PROCTORED EXAMS',
  description: 'Expert articles on exam preparation strategies, proctoring software technical setup, time management techniques, and professional certification pathways.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
  openGraph: {
    title: 'Blog & Exam Preparation Guides | TUTOR PROCTORED EXAMS',
    description: 'Expert articles on exam preparation strategies, proctoring software technical setup, time management techniques, and professional certification pathways.',
    url: `${SITE_CONFIG.domain}/blog`,
    siteName: SITE_CONFIG.name,
    type: 'website',
  },
};

export default function BlogLayout({ children }) {
  return <>{children}</>;
}
