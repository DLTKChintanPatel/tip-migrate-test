'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { BaseDTO } from '../../../../../common/dataservice/dto/baseDTO.model';
import { RskTypeDeleteRequestDTO } from '../../../../../common/dataservice/dto/rskTypeDeleteRequestDTO.model';
import { RskTypeHistListResponseDTO } from '../../../../../common/dataservice/dto/rskTypeHistListResponseDTO.model';
import { RskTypeRequestDTO } from '../../../../../common/dataservice/dto/rskTypeRequestDTO.model';
import { RskTypeSaveOrUpdateRequestDTO } from '../../../../../common/dataservice/dto/rskTypeSaveOrUpdateRequestDTO.model';
import { RskTypeSaveOrUpdateResponseDTO } from '../../../../../common/dataservice/dto/rskTypeSaveOrUpdateResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RskTypeService {
    constructor(public angularDataService: AngularDataService) {}

    getRskTypeHistList(params: RskTypeRequestDTO): Observable<RskTypeHistListResponseDTO> {
        return this.angularDataService.getRskTypeHistList(params).pipe(map(response => response.body));
    }

    saveOrUpdateRskType(params: RskTypeSaveOrUpdateRequestDTO): Observable<RskTypeSaveOrUpdateResponseDTO> {
        return this.angularDataService.saveOrUpdateRskType(params).pipe(map(response => response.body));
    }

    deleteRskType(params: RskTypeDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteRskType(params).pipe(map(response => response.body));
    }
}