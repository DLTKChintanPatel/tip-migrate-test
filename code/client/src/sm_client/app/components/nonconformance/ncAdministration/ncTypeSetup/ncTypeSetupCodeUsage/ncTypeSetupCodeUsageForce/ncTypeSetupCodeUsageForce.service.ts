// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';


@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupCodeUsageForceService {

  constructor(public angularDataService: AngularDataService) {
  }

  getCauseCodesFromNcType( params ) {
    return this.angularDataService.getCauseCodesForNcType(params).pipe(map(response => response.body));
  }

  findDispositionCodeList( params ) {
    return this.angularDataService.getDispositionCodesForNcType(params).pipe(map(response => response.body));
  }

  findProcessCodeList( params ) {
    return this.angularDataService.findProcessCodeList(params);
  }
}
