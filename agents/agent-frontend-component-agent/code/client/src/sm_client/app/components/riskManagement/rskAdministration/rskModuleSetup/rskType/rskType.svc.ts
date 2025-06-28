'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { RskTypeDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeDeleteRequestDTO.model';
import { RskTypeHistListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeHistListResponseDTO.model';
import { RskTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeRequestDTO.model';
import { RskTypeSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeSaveOrUpdateRequestDTO.model';
import { RskTypeSaveOrUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeSaveOrUpdateResponseDTO.model';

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