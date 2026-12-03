import { useEffect, useState } from 'react';

/**
 * Tracks the currently visible page section cleanly across manual scrolling and anchor navigation.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Ensure bottom-most section activates when near page bottom
      if (scrollY + viewportHeight >= docHeight - 60 && sectionIds.length > 0) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (lastId) {
          setActiveId(lastId);
          return;
        }
      }

      // Offset accounts for sticky header height
      const triggerOffset = 130;
      let currentId = sectionIds[0] ?? 'home';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) {
          continue;
        }
        const rect = element.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          currentId = id;
        }
      }

      setActiveId(currentId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [sectionIds]);

  return activeId;
}
