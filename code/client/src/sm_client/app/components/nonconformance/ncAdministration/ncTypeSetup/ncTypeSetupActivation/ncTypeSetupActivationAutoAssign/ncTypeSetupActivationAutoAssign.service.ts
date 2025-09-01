'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupActivationAutoAssignService {

    constructor(private angularDataService: AngularDataService) {
    }

    validateAssignToData(params, hideLoadPanel) {
      return this.angularDataService.validateAssignToData(params, hideLoadPanel);
    }
}
