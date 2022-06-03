// LINT_TAG 3F029FD38C7114B2ED5BACE94FEEFD954891A5EE6E28D5E312E53A718D629D77
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class DefectCodeQueryService {
    angularDataService: AngularDataService

    constructor (  angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
}