'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { PartCriticalityUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/partCriticalityUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeFormViewService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
    
    saveOrUpdatePartCriticality(params: PartCriticalityUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdatePartCriticality(params).pipe(
            map(response => response.body));
    }
}