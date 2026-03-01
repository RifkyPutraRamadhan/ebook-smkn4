import AOS from 'aos';
import 'aos/dist/aos.css';

export const initAnimations = () => {
  AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
    mirror: false
  });
};

export const refreshAnimations = () => {
  setTimeout(() => {
    AOS.refresh();
  }, 100);
};