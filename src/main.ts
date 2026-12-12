import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});

bootstrapApplication(AppComponent).catch((error) => console.error(error));
