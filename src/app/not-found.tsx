import Link from 'next/link';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import { buttonStyles } from '@/components/ui/buttonStyles';

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center bg-background pb-24 pt-32">
      <Container>
        <PageHeader
          eyebrow="404"
          title="Halaman tidak ditemukan"
          description="Link yang Anda buka mungkin sudah dipindahkan atau tidak pernah ada."
        />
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
