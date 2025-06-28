// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class IpTypeParamsReportSetupService {

    constructor(public angularDataService: AngularDataService) {
    }

    getMemoText(params) {
      return this.angularDataService.getMemoText(params).pipe(map(response => response.body));
    }
}
