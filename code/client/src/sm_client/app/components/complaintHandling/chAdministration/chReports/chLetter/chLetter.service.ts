// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})  
export class ChLetterService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getChLetterTypeList(params) {
        return this.angularDataService.getChLetterTypeList(params).pipe( 
            map(response => response.body)
         );
    }

    // getChLetterReport(params) {
    //     return this.angularDataService.getChLetterReport(params).pipe( result => result.data );
    // }

    checkChIdentification(params) {
        return this.angularDataService.checkChIdentification(params).pipe( 
            map(response => response.body)
         );
    }


}

