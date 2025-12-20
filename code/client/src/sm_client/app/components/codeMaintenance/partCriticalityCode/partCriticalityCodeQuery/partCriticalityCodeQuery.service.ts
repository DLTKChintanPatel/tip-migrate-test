'use strict';

import { Injectable } from "@angular/core";
import { PartCriticalityCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/partCriticalityCodeListRequestDTO.model";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeQueryService {
    angularDataService: AngularDataService;
    constructor (angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    listPartCriticalities(params: PartCriticalityCodeListRequestDTO) {
        return this.angularDataService.listPartCriticalities(params).pipe(
            map(response => response.body)
        )
    }

}