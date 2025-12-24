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
