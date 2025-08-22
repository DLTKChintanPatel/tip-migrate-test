// LINT_TAG 348CEF8E118589B46FD97994EA9879725F9852748AFDEC3DE0C2A0E71350D466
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