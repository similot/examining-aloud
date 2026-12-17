import './styles.css';
import heroImage from './images/hero-image.jpg';

const imgContainer = document.querySelector('.img-container');

const image = document.createElement('img');
image.src = heroImage;
image.classList.add('hero-image');

// imgContainer.appendChild(image);