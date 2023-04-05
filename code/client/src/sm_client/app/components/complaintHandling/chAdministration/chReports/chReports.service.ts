// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { ChRecordGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})  
export class ChReportsService {

    constructor(private angularDataService: AngularDataService, private angularDataService: AngularDataService) {}

    getCaTypesForReport(params: BaseRequestDTO) {
        return this.angularDataService.getCaTypesForReport(params).pipe(
            map(response => response.body)
        );
    }

    checkChIdentification(params: ChRecordGetRequestDTO) {
        return this.angularDataService.checkChIdentification(params).pipe(
            map(response => response.body)
        )
    }

    getMRUList(params: string) {
        return this.angularDataService.getMRUList(params);
    }
    
    addMRUEntry(params: string, value: string) {
        return this.angularDataService.addMRUEntry(params,value)
    }
}

