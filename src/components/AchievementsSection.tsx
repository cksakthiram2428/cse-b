import React from 'react';
import { CLASS_ACHIEVEMENTS } from '../data/classData';
import { Trophy, Award, Zap, Sparkles } from 'lucide-react';
import { LineByLineReveal, LinearLightText, ZoomCard3D } from './ScrollMotionPrimitives';
import { StudentMonogram } from './StudentMonogram';

export const AchievementsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy className="w-5 h-5 text-[#F1EDE4]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#F1EDE4]" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#F1EDE4]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#F1EDE4]" />;
    }
  };

  return (
    <section id="achievements" className="py-14 px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto relative">
      <div className="mb-12">
        <LineByLineReveal
          as="h2"
          lines={['Class Distinctions']}
          className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.025em]"
        />
      </div>

      {/* Asymmetric Split: Valedictorian Left (5 cols), Distinction Honors Right (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div id="valedictorian" className="lg:col-span-5">
          <ZoomCard3D className="liquid-glass-elevated flex flex-col items-start gap-5">
            <StudentMonogram name="Aarav Sharma" size="lg" />

            <div>
              <LineByLineReveal
                as="h3"
                lines={['Aarav Sharma']}
                className="text-3xl sm:text-4xl font-bold mb-3"
              />

              <p className="layer-body text-base sm:text-lg text-[#C4C0B6] leading-[1.65]">
                Valedictorian achieving a 3.98 cumulative GPA across distributed operating systems, neural network architectures, and quantum algorithms. Delivering the 2026 Convocation Address.
              </p>
            </div>
          </ZoomCard3D>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
          {CLASS_ACHIEVEMENTS.map((item) => (
            <ZoomCard3D
              key={item.id}
              className="liquid-glass flex items-start gap-4 h-full"
            >
              <div className="pt-1 shrink-0">
                {getIcon(item.iconName)}
              </div>
              <div className="min-w-0">
                <p className="layer-tag text-xs uppercase tracking-wider text-[#C4C0B6] font-medium mb-1.5">
                  {item.category}
                </p>
                <LinearLightText
                  as="h3"
                  className="layer-title font-display text-xl sm:text-2xl font-bold leading-[1.2] mb-2"
                >
                  {item.title}
                </LinearLightText>
                <p className="layer-body text-sm font-medium text-[#F1EDE4] mb-2">{item.studentName}</p>
                <p className="layer-meta text-sm sm:text-base text-[#C4C0B6] leading-[1.6]">{item.description}</p>
              </div>
            </ZoomCard3D>
          ))}
        </div>
      </div>
    </section>
  );
};
