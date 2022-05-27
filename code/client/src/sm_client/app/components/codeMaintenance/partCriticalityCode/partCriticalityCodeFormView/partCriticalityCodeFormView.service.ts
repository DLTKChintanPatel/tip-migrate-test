// LINT_TAG 348CEF8E118589B46FD97994EA9879725F9852748AFDEC3DE0C2A0E71350D466
'use strict';

import DataService from "../../../../common/dataservice/dataService";

import { Injectable } from "@angular/core";
import { HttpResponse } from "@angular/common/http";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { PartCriticalityUpdateResponseDTO } from "../../../../common/dataservice/dto/partCriticalityUpdateResponseDTO.model";
import { PartCriticalityUpdateRequestDTO } from "../../../../common/dataservice/dto/partCriticalityUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeFormViewService {
    dataService: DataService;
    angularDataService: AngularDataService;
    constructor ( dataService: DataService, angularDataService: AngularDataService ) {
        this.dataService = dataService;
        this.angularDataService = angularDataService;
    }
    
    saveOrUpdatePartCriticality(params: PartCriticalityUpdateRequestDTO) {
        //return this.dataService.saveOrUpdatePartCriticality(params).then(result => result.data);
        return this.angularDataService.saveOrUpdatePartCriticality(params).pipe(
            map((response: HttpResponse<PartCriticalityUpdateResponseDTO>) => {
                return response.body;
            }));
    }
}