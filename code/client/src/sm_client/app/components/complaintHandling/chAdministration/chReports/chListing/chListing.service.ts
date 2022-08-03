// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})  
export class ChListingService {

    constructor(private angularDataService: AngularDataService) {}

    getAllChTypes(params: ChTypeListRequestDTO) {
        return this.angularDataService.getAllChTypeList(params).pipe(
            map(response => response.body)
        )
    }

}

