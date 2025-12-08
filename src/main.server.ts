import { renderModule } from '@angular/platform-server';
import { AppModule } from './app/app.module';
import { environment } from './environments/environment.prod';
import { enableProdMode } from '@angular/core';

if (environment.production) {
  enableProdMode();
}

export default function render(options: { document?: string; url?: string }) {
  return renderModule(AppModule, options);
}
