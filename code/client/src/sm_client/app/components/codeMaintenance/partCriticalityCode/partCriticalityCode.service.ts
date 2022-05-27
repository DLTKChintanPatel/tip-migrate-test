// LINT_TAG 452DF1E9263828E5E9E35DD382E4034C470D133F6DE580B01BEE69053EE1FD4B
'use strict';

import DataService from "../../../common/dataservice/dataService";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { PartCriticalityUpdateResponseDTO } from '../../../common/dataservice/dto/partCriticalityUpdateResponseDTO.model';
import { PartCriticalityUpdateRequestDTO } from '../../../common/dataservice/dto/partCriticalityUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeService {
    dataService: DataService;
    angularDataService: AngularDataService;

    constructor ( dataService: DataService, angularDataService: AngularDataService ) {
        this.dataService = dataService;
        this.angularDataService = angularDataService;
    }

    saveOrUpdatePartCriticality(params: PartCriticalityUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdatePartCriticality(params).pipe(
            map((response: HttpResponse<PartCriticalityUpdateResponseDTO>) => {
                return response.body;
            }));
    }
}