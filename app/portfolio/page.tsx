import SectionHeader from '@/components/ui/SectionHeader'
import GalleryGrid from '@/components/ui/GalleryGrid'

export const metadata = {
  title: 'معرض الأعمال — Portfolio | Barkaoui Déco',
  description: '+82 صورة حقيقية من إنجازات زياد البركاوي — دهان، بلاكو، جبس، حدادة، بريكولاج. فلترة ذكية بالخدمة والغرفة.',
}

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-void pt-24">
      <section className="section-pad">
        <div className="container-site px-5">
          <SectionHeader
            badge="معرض الأعمال — Portfolio"
            titleAr="كل الإنجازات"
            titleFr="Toutes nos réalisations"
            subAr="+82 إنجاز حقيقي — فلتر بنوع الخدمة ثم بنوع الغرفة"
            subFr="Filtrez par spécialité puis par type d'espace"
          />
          <GalleryGrid />
        </div>
      </section>
    </div>
  )
}
