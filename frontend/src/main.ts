import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app-routing.module';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideSocketIo, SocketIoConfig } from 'ngx-socket-io';
import { environment } from './environments/environment';

const socketIoConfig: SocketIoConfig = { url: environment.host, options: {} };

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideSocketIo({ url: environment.host, options: {} })
  ]
});