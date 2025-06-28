'use strict';

import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';
import {AppNgModule} from './app/app.module';
import config from 'devextreme/core/config'; 
import { licenseKey } from './devextreme-license'; 
 
config({ licenseKey });

platformBrowserDynamic().bootstrapModule(AppNgModule);

