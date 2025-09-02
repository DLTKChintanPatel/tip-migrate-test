'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupNotificationService {

    constructor(public angularDataService: AngularDataService) {
    }

    getNotificationTemplates(params) {
      return this.angularDataService.getNotificationTemplates(params);
    }
}
