// LINT_TAG 91B5B1D5F3C6B86FD23B1AA346F70B7FA40B7D17AD925791090D3D9DE2BA4BB8
'use strict';

import DataService from "../../../../common/dataservice/dataService";

import { Injectable } from "@angular/core";
import { PartCriticalityCodeListRequestDTO } from "../../../../common/dataservice/dto/partCriticalityCodeListRequestDTO.model";
import { PartCriticalityCodeListResponseDTO } from "../../../../common/dataservice/dto/partCriticalityCodeListResponseDTO.model";
import { HttpResponse } from "@angular/common/http";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeQueryService {
    dataService: DataService;
    angularDataService: AngularDataService;
    constructor ( dataService: DataService, angularDataService: AngularDataService ) {
        this.dataService = dataService;
        this.angularDataService = angularDataService;
    }

    listPartCriticalities(params: PartCriticalityCodeListRequestDTO) {
        //return this.dataService.listPartCriticalities(params).then(result => result.data);
        return this.angularDataService.listPartCriticalities(params).pipe(
            map((response: HttpResponse<PartCriticalityCodeListResponseDTO>) => {
                return response.body;
            })
        )
    }

}