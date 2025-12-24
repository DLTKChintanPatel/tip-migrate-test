'use strict';

import { bootstrapApplication } from '@angular/platform-browser';
import AppComponent from './app/app.component';
import { appConfig } from './app/app.config';
import config from 'devextreme/core/config';
import { licenseKey } from './devextreme-license';
 
config({ licenseKey });

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error('Application bootstrap failed:', err));

