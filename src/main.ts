import { platformBrowser } from '@angular/platform-browser';
import { MainModule } from './app/main/main.config';

platformBrowser().bootstrapModule(MainModule)
  .catch(err => console.error(err));
