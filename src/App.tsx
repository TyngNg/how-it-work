import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from './utils/cn';

gsap.registerPlugin(ScrollTrigger);

const stepClassName =
  'bg-[#F6F7FA] max-w-25 p-4.5 text-center rounded-2xl uppercase tracking-wide font-bold text-nowrap';

const steps = [
  {
    number: '01',
    title: 'Open free account',
    image:
      'https://assets.website-files.com/600af88b128ed6334f4b7ef6/600b04a36ffbc054a6c046c6_Sign%20up.svg',
    text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.',

    imageActive: {
      scale: 1.15,
      y: -20,
    },

    textActive: {
      x: 20,
      color: '#006CD0',
    },

    dotActive: {
      scale: 2.5,
    },
  },

  {
    number: '02',
    title: 'Submit your design',
    image:
      'https://assets.website-files.com/600af88b128ed6334f4b7ef6/600b04a3a33b8e5cc5e9dd68_Submit.svg',
    text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.',

    imageActive: {
      scale: 1.05,
      y: -10,
    },

    textActive: {
      x: -20,
      color: '#006CD0',
    },

    dotActive: {
      scale: 2,
    },
  },

  {
    number: '03',
    title: 'Grow in the community',
    image:
      'https://assets.website-files.com/600af88b128ed6334f4b7ef6/600b04a3e6ddc2e9df0ad20a_Votes.svg',
    text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.',

    imageActive: {
      scale: 1.2,
      y: -30,
    },

    textActive: {
      x: 30,
      color: '#006CD0',
    },

    dotActive: {
      scale: 2,
    },
  },
];

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const heroCards = useRef<HTMLDivElement[]>([]);
  const heroDots = useRef<HTMLDivElement[]>([]);
  const heroLine = useRef<HTMLDivElement>(null);
  const heroTrack = useRef<HTMLDivElement>(null);

  const desktopScrollSteps = useRef<HTMLDivElement[]>([]);
  const mobileScrollSteps = useRef<HTMLDivElement[]>([]);
  const desktopScrollLine = useRef<HTMLDivElement>(null);
  const mobileScrollLine = useRef<HTMLDivElement>(null);
  const desktopScrollDots = useRef<HTMLDivElement[]>([]);
  const mobileScrollDots = useRef<HTMLDivElement[]>([]);
  const desktopScrollImages = useRef<HTMLImageElement[]>([]);
  const mobileScrollImages = useRef<HTMLImageElement[]>([]);
  const desktopScrollTexts = useRef<HTMLDivElement[]>([]);
  const mobileScrollTexts = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const active = {
      backgroundColor: '#fff',
      color: '#006CD0',
      boxShadow: '7px 7px 20px rgba(18,18,18,.07)',
    };

    const inactive = {
      backgroundColor: '#F6F7FA',
      color: '#121212',
      boxShadow: 'none',
    };

    gsap.set(heroCards.current, inactive);
    gsap.set(heroDots.current, {
      backgroundColor: '#F6F7FA',
    });

    gsap.set(heroDots.current[0], {
      backgroundColor: '#006CD0',
    });

    gsap.set(heroCards.current[0], active);

    const tl = gsap.timeline({
      repeat: -1,
      defaults: {
        ease: 'none',
      },
    });

    tl.to(heroLine.current, {
      height: '50%',
      duration: 0.5,
      ease: 'none',
    });

    tl.to(heroDots.current[1], {
      backgroundColor: '#006CD0',
      duration: 0.1,
    });

    tl.to(
      heroCards.current[1],
      {
        backgroundColor: '#fff',
        color: '#006CD0',
        boxShadow: '7px 7px 20px rgba(18,18,18,.07)',
        duration: 0.1,
      },
      '<',
    );

    tl.to(heroLine.current, {
      height: '100%',
      duration: 0.5,
      ease: 'none',
    });

    tl.to(heroDots.current[2], {
      backgroundColor: '#006CD0',
      duration: 0.1,
    });

    tl.to(
      heroCards.current[2],
      {
        backgroundColor: '#fff',
        color: '#006CD0',
        boxShadow: '7px 7px 20px rgba(18,18,18,.07)',
        duration: 0.1,
      },
      '<',
    );

    tl.to({}, { duration: 0.3 });

    tl.eventCallback('onRepeat', () => {
      gsap.set(heroLine.current, {
        height: 0,
      });

      gsap.set(heroDots.current.slice(1), {
        backgroundColor: '#F6F7FA',
      });

      gsap.set(heroCards.current.slice(1), inactive);

      gsap.set(heroDots.current[0], {
        backgroundColor: '#006CD0',
      });

      gsap.set(heroCards.current[0], active);
    });

    return () => {
      tl.kill();
    };
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const createAnimation = () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());

        const isMobile = window.innerWidth < 768;

        const stepsRef = isMobile
          ? mobileScrollSteps.current
          : desktopScrollSteps.current;

        const line = isMobile
          ? mobileScrollLine.current
          : desktopScrollLine.current;

        const dots = isMobile
          ? mobileScrollDots.current
          : desktopScrollDots.current;

        const images = isMobile
          ? mobileScrollImages.current
          : desktopScrollImages.current;

        const texts = isMobile
          ? mobileScrollTexts.current
          : desktopScrollTexts.current;

        gsap.set(dots, {
          scale: 1,
          backgroundColor: '#eeeff4',
        });

        gsap.set(images, {
          opacity: isMobile ? 1 : 0.5,
          filter: 'drop-shadow(0 0 0 transparent)',
        });

        gsap.set(texts, {
          opacity: isMobile ? 1 : 0.5,
          backgroundColor: '#EEEFF4',
          boxShadow: 'none',
        });

        if (line) {
          gsap.set(line, {
            scaleY: 0,
            transformOrigin: 'top center',
          });
        }

        stepsRef.forEach((step, index) => {
          ScrollTrigger.create({
            trigger: step,
            start: isMobile ? 'top 70%' : 'top 60%',

            onEnter: () => {
              const tl = gsap.timeline();

              if (index > 0 && line) {
                tl.to(line, {
                  scaleY: index / (steps.length - 1),
                  duration: 1,
                  ease: 'power2.inOut',
                });
              }

              tl.to(dots[index], {
                scale: 2,
                backgroundColor: '#006CD0',
                duration: 0.5,
                ease: 'back.out(2)',
              });

              tl.to(
                images[index],
                {
                  opacity: 1,
                  filter: 'drop-shadow(0 20px 30px rgba(18,18,18,.07))',
                  duration: 0.5,
                },
                '<',
              );

              tl.to(
                texts[index],
                {
                  opacity: 1,
                  backgroundColor: '#fff',
                  boxShadow: '7px 7px 20px rgba(18,18,18,.07)',
                  duration: 0.5,
                },
                '<',
              );
            },

            onLeaveBack: () => {
              gsap.to(dots[index], {
                scale: 1,
                backgroundColor: '#eeeff4',
                duration: 0.3,
              });

              gsap.to(images[index], {
                opacity: isMobile ? 1 : 0.5,
                filter: 'drop-shadow(0 0 0 transparent)',
                duration: 0.3,
              });

              gsap.to(texts[index], {
                opacity: isMobile ? 1 : 0.5,
                backgroundColor: '#EEEFF4',
                boxShadow: 'none',
                duration: 0.3,
              });

              if (index > 0 && line) {
                gsap.to(line, {
                  scaleY: (index - 1) / (steps.length - 1),
                  duration: 0.5,
                });
              }
            },
          });
        });

        ScrollTrigger.refresh();
      };

      createAnimation();

      let timer: number;

      const resize = () => {
        clearTimeout(timer);

        timer = window.setTimeout(() => {
          createAnimation();
        }, 200);
      };

      window.addEventListener('resize', resize);

      return () => {
        window.removeEventListener('resize', resize);

        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    });

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const resize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      {/* Header */}
      <section className="relative z-1000 bg-[#f6f7fa]">
        <div className="max-w-270 mx-auto max-lg:px-10 px-1 bg-inherit flex items-center justify-between relative z-100">
          <a
            href="/"
            className="py-5 text-[#121212] text-base font-extrabold!  no-underline tracking-wider"
          >
            Blockiez | Tene & Lisi
          </a>

          <nav className="hidden lg:flex items-center">
            <a
              href="#"
              className="mr-5 px-5 py-5 text-[#006cd0] text-sm no-underline"
            >
              More Resources
            </a>

            <a
              href="#"
              className="px-6 py-3.5 rounded-md bg-[#006cd0] h-12 text-sm text-white"
            >
              Clone
            </a>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex flex-col gap-2 py-3"
          >
            <span
              className={cn(
                'block w-6 h-0.5 rounded-full transition-all ',
                isOpen
                  ? 'bg-[#1e90ff] rotate-45 translate-y-1.25'
                  : 'bg-[#474a57]',
              )}
            />

            <span
              className={cn(
                'block w-6 h-0.5 rounded-full transition-all',
                isOpen
                  ? 'bg-[#1e90ff] -rotate-45 -translate-y-1.25'
                  : 'bg-[#474a57]',
              )}
            />
          </button>
        </div>

        {/* hidden behind mobile navbar */}
        <div
          className={cn(
            'lg:hidden absolute left-0 top-full w-full bg-[#f6f7fa] border-b-[#d9dbe1] border-b z-[-1] transition-transform duration-300',
            isOpen ? 'translate-y-0' : '-translate-y-full',
          )}
        >
          <nav className="max-w-270 mx-auto max-lg:px-10 flex flex-col gap-3  items-center">
            <a href="#" className="mt-5 mb-5 text-center text-[#006cd0]">
              More Resources
            </a>

            <a
              href="#"
              className="mb-5 px-6 py-3.5 rounded-md bg-[#006cd0] h-12 text-white inline-block no-underline cursor-pointer"
            >
              Clone
            </a>
          </nav>
        </div>
      </section>
      {/* Hero */}
      <section className="flex flex-col lg:flex-row lg:mx-auto lg:max-w-235 items-start min-h-screen pt-18 px-[10%] lg:pt-30">
        <div>
          <p className="text-[#006cd0] font-bold text-sm tracking-[2px] uppercase">
            blockiez 01
          </p>

          <h1 className="mt-5 mb-3 text-[62px] leading-tight font-medium max-md:text-[32px] max-md:leading-10.25 lg:w-[12ch]">
            Scroll into view for how it works section
          </h1>

          <p className="mt-0 mb-[1%] text-[#70768a] text-lg leading-normal font-normal">
            Add more steps by duplicating the last 'step block'
          </p>
        </div>

        <div className="flex text-sm lg:h-97 h-82.5 mx-auto max-md:mt-[15%]">
          {/* Left Steps */}
          <div className="flex flex-col gap-8 justify-between items-center">
            <div
              ref={(el) => {
                if (el) heroCards.current[0] = el;
              }}
              className={stepClassName}
            >
              Step 01
            </div>

            <div
              className={stepClassName}
              ref={(el) => {
                if (el) heroCards.current[2] = el;
              }}
            >
              Step 03
            </div>
          </div>

          {/* Dots */}
          <div className="relative w-12 lg:h-97 h-82.5 mx-6">
            <div ref={heroTrack} className="absolute inset-0 my-4.5">
              <div className="absolute left-1/2 top-2 bottom-2 -translate-x-1/2 w-1.5">
                <div className="absolute inset-0 bg-[#F6F7FA]" />
                <div
                  ref={heroLine}
                  className="absolute top-0 left-0 w-full h-0 bg-[#006CD0]"
                />
              </div>

              {/* Dot 1 */}
              <div
                ref={(el) => {
                  if (el) heroDots.current[0] = el;
                }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#F6F7FA]"
              />

              {/* Dot 2 */}
              <div
                ref={(el) => {
                  if (el) heroDots.current[1] = el;
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#F6F7FA]"
              />

              {/* Dot 3 */}
              <div
                ref={(el) => {
                  if (el) heroDots.current[2] = el;
                }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#F6F7FA]"
              />
            </div>
          </div>

          {/* Right Step */}
          <div className="flex flex-col gap-8 justify-center items-center">
            <div
              className={stepClassName}
              ref={(el) => {
                if (el) heroCards.current[1] = el;
              }}
            >
              Step 02
            </div>
          </div>
        </div>
      </section>
      {/* Scroll Section */}
      {/* desktop */}
      <section className="relative max-w-270 max-md:hidden mx-10 lg:mx-auto">
        <div className="relative">
          {/* timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2">
            <div className="absolute top-[16.666%] bottom-[16.666%] w-1 bg-[#eeeff4] overflow-hidden">
              {' '}
              <div
                ref={desktopScrollLine}
                className="absolute top-0 left-0 w-full h-full bg-[#006CD0] origin-top scale-y-0"
              />
            </div>
          </div>
          {steps.map((item, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) desktopScrollSteps.current[index] = el;
              }}
              className={`min-h-screen flex items-center ${
                index % 2 === 0 ? '' : 'flex-row-reverse'
              }`}
            >
              {/* Image */}
              <div className="w-2/5 flex justify-center">
                <img
                  ref={(el) => {
                    if (el) desktopScrollImages.current[index] = el;
                  }}
                  src={item.image}
                  // here
                  className="w-60"
                  alt=""
                />
              </div>

              {/* Dot + Line */}
              <div className="w-1/5 h-full flex justify-center relative">
                {/* dot */}
                <div
                  ref={(el) => {
                    if (el) desktopScrollDots.current[index] = el;
                  }}
                  className="relative z-10 w-3 h-3 rounded-full bg-[#eeeff4] translate-y-px"
                />
              </div>

              {/* Text */}
              <div className="w-2/5">
                <div
                  ref={(el) => {
                    if (el) desktopScrollTexts.current[index] = el;
                  }}
                  className="rounded-2xl p-[12%]  bg-[#EEEFF4]"
                >
                  <div className="font-bold tracking-[2px] text-[#006cd0] uppercase">
                    {item.number}
                  </div>
                  <h2 className="mt-6 text-2xl leading-[1.4] font-medium">
                    {item.title}
                  </h2>
                  <p className="mt-5 text-base leading-normal text-[#70768a]">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* mobile */}
      <section className="md:hidden px-6">
        <div className="relative">
          {/* ONE FULL LINE */}
          <div className="absolute left-1/2 -translate-x-1/2 top-62 bottom-67.5 w-1 bg-[#eeeff4] z-0">
            <div
              ref={mobileScrollLine}
              className="w-full h-full bg-[#006CD0] origin-top scale-y-0"
            />
          </div>

          {steps.map((item, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) mobileScrollSteps.current[index] = el;
              }}
              className="relative z-10"
            >
              {/* TEXT */}
              <div
                ref={(el) => {
                  if (el) mobileScrollTexts.current[index] = el;
                }}
                className="rounded-2xl p-8 bg-[#EEEFF4]"
              >
                <div className="font-bold tracking-[2px] text-[#006cd0] uppercase">
                  {item.number}
                </div>

                <h2 className="mt-6 text-2xl leading-[1.4] font-medium">
                  {item.title}
                </h2>

                <p className="mt-5 text-base leading-normal text-[#70768a]">
                  {item.text}
                </p>
              </div>

              {/* DOT */}
              <div className="flex justify-center mt-10">
                <div
                  ref={(el) => {
                    if (el) mobileScrollDots.current[index] = el;
                  }}
                  className="w-4 h-4 rounded-full bg-[#eeeff4]"
                />
              </div>

              {/* IMAGE */}
              <div className="flex justify-center my-20">
                <img
                  ref={(el) => {
                    if (el) mobileScrollImages.current[index] = el;
                  }}
                  src={item.image}
                  className="w-60 opacity-50"
                  alt=""
                />
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Footer */}
      <section className="bg-[#121212] py-[5%]">
        <div className=" max-w-182 mx-auto flex flex-col px-5">
          <div className="flex gap-5 max-lg:flex-col max-lg:py-[5%]">
            <img src="./footerImg.png" alt="" className="w-30 h-30" />
            <div>
              <p className="text-2xl text-[#eeeff4] my-2.5">Hey Webflowers!</p>
              <p className="text-[#8c8f97] text-center max-w-[47ch]">
                We are Mor Tene and Ilya Lisi, couple in life and partners at
                work. Mor is a designer ✍️ and Ilya is a filmmaker 📹 Blockiez
                is our new collaboration 🤘.
              </p>
            </div>
          </div>
          <hr className="text-[#474a57] my-5" />
          <div className="flex justify-between text-[#8c8f97] max-lg:flex-col max-lg:items-center max-lg:gap-6.5 font-semibold text-lg pt-2.5">
            <p>Follow us on</p>
            <div className="flex gap-8 pr-4 max-lg:pb-4">
              <a href="#" className="m-auto">
                <img
                  src="https://assets.website-files.com/600af88b128ed6334f4b7ef6/600af88b128ed63f154b7f0b_Instagram.svg"
                  alt="ig"
                />
              </a>
              <a href="#" className="m-auto">
                <img
                  src="https://assets.website-files.com/600af88b128ed6334f4b7ef6/600af88b128ed6577a4b7efa_Dribbble.svg"
                  alt="dribbble"
                />
              </a>
              <a href="#" className="m-auto">
                <img
                  src="https://assets.website-files.com/600af88b128ed6334f4b7ef6/600af88b128ed648dd4b7efb_YouTube.svg"
                  alt="youtube"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
