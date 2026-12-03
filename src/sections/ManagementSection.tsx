import {
  ClipboardCheck,
  FolderKanban,
  Inbox,
  MapPin,
  MessageSquare,
  Users,
} from 'lucide-react';
import { managementData, type ManagementIconKey } from '../data/management';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { MotionReveal } from '../components/MotionReveal';

const MANAGEMENT_ICONS: Record<ManagementIconKey, typeof Users> = {
  users: Users,
  inbox: Inbox,
  'folder-kanban': FolderKanban,
  'map-pin': MapPin,
  'message-square': MessageSquare,
  'clipboard-check': ClipboardCheck,
};

export function ManagementSection() {
  return (
    <section id="management" className="bg-[#F5F0E6] py-20 text-[#171717] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Sticky Editorial Intro + Architectural Image */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <SectionHeading
                eyebrow={managementData.eyebrow}
                title={managementData.title}
                description={managementData.description}
                theme="light"
              />

              <div className="mt-8 border border-[#D4AF37]/40 bg-[#FAF7F2] p-2.5">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#171717]">
                  <SafeImage
                    src={managementData.image}
                    alt={managementData.imageAlt}
                    loading="lazy"
                    fallbackLabel="ZS Consultancy Operations"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Operational Areas Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {managementData.areas.map((area, index) => {
                const Icon = MANAGEMENT_ICONS[area.icon];
                return (
                  <MotionReveal key={area.id} delay={index * 0.05}>
                    <article className="flex h-full flex-col justify-between border border-[#171717]/12 bg-[#FAF7F2] p-6 transition-colors duration-200 hover:border-[#D4AF37]">
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF37]/45 bg-[#171717] text-[#D4AF37]">
                            <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                          </div>
                          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#777777]">
                            {area.scopeDetail}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-semibold leading-snug text-[#171717]">
                          {area.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#777777]">
                          {area.description}
                        </p>
                      </div>
                    </article>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
