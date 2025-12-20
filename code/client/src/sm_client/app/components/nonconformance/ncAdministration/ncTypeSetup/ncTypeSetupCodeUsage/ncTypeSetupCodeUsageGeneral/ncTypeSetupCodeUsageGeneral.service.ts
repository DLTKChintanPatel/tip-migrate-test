'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupCodeUsageGeneralService {

  constructor(public angularDataService: AngularDataService) {
  }

  getStandardDispositionList(request) {
    return this.angularDataService.getStandardDispositionList( request );
}
}
