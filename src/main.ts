import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { WELCOME_ROUTES } from './app/pages/welcome/welcome.routes';

// NG-ZORRO Modules
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzImageModule } from 'ng-zorro-antd/image';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzRateModule } from 'ng-zorro-antd/rate';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzCommentModule } from 'ng-zorro-antd/comment';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { FormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe } from '@angular/common';

bootstrapApplication(App, {
  providers: [
    appConfig.providers,
    provideRouter(WELCOME_ROUTES),
    importProvidersFrom(
      FormsModule,
      CommonModule,
      CurrencyPipe,
      NzButtonModule,
      NzLayoutModule,
      NzTabsModule,       // pour <nz-tabset>
      NzImageModule,
      NzGridModule,
      NzRateModule,
      NzDividerModule,
      NzTagModule,
      NzBreadCrumbModule,
      NzRadioModule,
      NzDatePickerModule,
      NzCommentModule,
      NzAvatarModule
    )
  ]
})
.catch(err => console.error(err));
