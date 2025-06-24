// src/sm_client/app/common/dataservice/angular-data-service.token.ts

import { InjectionToken } from '@angular/core';
import { IAngularDataService } from './angularDataService.interface';

export const ANGULAR_DATA_SERVICE = new InjectionToken<IAngularDataService>('ANGULAR_DATA_SERVICE');
