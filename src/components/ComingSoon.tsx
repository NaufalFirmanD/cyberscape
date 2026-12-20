import Link from 'next/link';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import { buttonStyles } from '@/components/ui/buttonStyles';

interface ComingSoonProps {
  title: string;
  description?: string;
}

/** Temporary page body for routes whose features are not built yet. */
export default function ComingSoon({
  title,
  description = 'Halaman ini sedang kami siapkan. Sementara itu, jelajahi koleksi kami.',
}: ComingSoonProps) {
  return (
    <section className="flex min-h-screen items-center bg-background pb-24 pt-32">
      <Container>
        <PageHeader eyebrow="Coming Soon" title={title} description={description} />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className={buttonStyles()}>
            Explore Shop
          </Link>
          <Link href="/" className={buttonStyles({ variant: 'outline' })}>
            Back Home
          </Link>
        </div>
      </Container>
    </section>
  );
}
