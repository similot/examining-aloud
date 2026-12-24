import './styles.css';
import heroImage from './images/hero-image.jpg';
import { randomiseUnderline } from './dom.js';

const imgContainer = document.querySelector('.img-container');

const image = document.createElement('img');
image.src = heroImage;
image.classList.add('hero-image');

randomiseUnderline();
