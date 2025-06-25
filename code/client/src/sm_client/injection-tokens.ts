import { InjectionToken } from '@angular/core';
import { IAngularDataService } from './app/common/dataservice/IAngularDataService.interface';

export const ANGULAR_DATA_SERVICE = new InjectionToken<IAngularDataService>('ANGULAR_DATA_SERVICE');
