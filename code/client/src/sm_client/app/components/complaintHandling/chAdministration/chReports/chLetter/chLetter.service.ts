// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { ChRecordGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model';

@Injectable({
    providedIn: 'root',
})  
export class ChLetterService {
  
    constructor(private dataService: DataService,private angularDataService: AngularDataService) {}

    getChLetterTypeList(params: BaseRequestDTO) {
        return this.angularDataService.getChLetterTypeList(params).pipe( 
            map(response => response.body)
         );
    }

    getMRUList(params: string) {
        return this.dataService.getMRUList(params);
    }
    
    addMRUEntry(params: string, value: string) {
        return this.dataService.addMRUEntry(params,value)
    }

}

