import { useRef, useState } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export const useHeroAnimations = (
  containerRef: RefObject<HTMLElement | null>,
  totalFlavors: number,
) => {
  const animationLock = useRef(false);
  const directionRef = useRef(1);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Product entrance and floating animations
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          if (context.conditions?.reduced) {
            animationLock.current = false;
            setIsAnimating(false);
            return;
          }

          const direction = directionRef.current;

          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
            onComplete: () => {
              animationLock.current = false;
              setIsAnimating(false);
            },
          });

          // Background text
          tl.fromTo(
            ".background-text",
            {
              x: 100 * direction,
              opacity: 0,
              scale: 1.15,
            },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
            },
            0,
          );

          // Product information
          tl.fromTo(
            ".hero-content",
            {
              y: 45,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
            },
            0.1,
          );

          // Product entrance
          tl.fromTo(
            ".product-image",
            {
              x: 250 * direction,
              rotation: 25 * direction,
              scale: 0.7,
              opacity: 0,
            },
            {
              x: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 1.1,
            },
            0,
          );

          // Floating ingredients entrance
          tl.fromTo(
            ".ingredient",
            {
              scale: 0,
              opacity: 0,
              rotation: -60,
            },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.8,
              stagger: 0.1,
            },
            0.3,
          );

          // Continuous product floating
          gsap.to(".product-float", {
            y: -18,
            rotation: 3,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          // Continuous ingredients floating
          gsap.to(".ingredient-float", {
            y: -25,
            rotation: 20,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            stagger: 0.3,
            ease: "sine.inOut",
          });
        },
      );

      return () => media.revert();
    },
    {
      scope: containerRef,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    },
  );

  // Exit animation
  const { contextSafe } = useGSAP({
    scope: containerRef,
  });

  const changeFlavor = contextSafe((index: number, direction = 1) => {
    if (animationLock.current || index === activeIndex) {
      return;
    }

    animationLock.current = true;
    setIsAnimating(true);
    directionRef.current = direction;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveIndex(index);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveIndex(index);
      },
    });

    tl.to(".product-image", {
      x: -250 * direction,
      rotation: -25 * direction,
      scale: 0.7,
      opacity: 0,
      duration: 0.45,
      ease: "power2.in",
    });

    tl.to(
      ".hero-content",
      {
        y: -25,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
      },
      0,
    );

    tl.to(
      ".background-text",
      {
        x: -100 * direction,
        opacity: 0,
        duration: 0.4,
      },
      0,
    );

    tl.to(
      ".ingredient",
      {
        scale: 0,
        opacity: 0,
        duration: 0.3,
      },
      0,
    );
  });

  const nextFlavor = () => {
    changeFlavor((activeIndex + 1) % totalFlavors, 1);
  };

  const previousFlavor = () => {
    changeFlavor((activeIndex - 1 + totalFlavors) % totalFlavors, -1);
  };

  return {
    activeIndex,
    isAnimating,
    changeFlavor,
    nextFlavor,
    previousFlavor,
  };
};
