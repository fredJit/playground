import './style.css';

const button = document.querySelector<HTMLButtonElement>('#counter');

if (button) {
  let clicks = 0;
  button.addEventListener('click', () => {
    clicks += 1;
    button.textContent = `Clicks: ${clicks}`;
  });
}
