'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { GtCommCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritResponseDTO.model';
import { GtCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListRequestDTO.model';
import { GtCriteriaReqToolListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListResponseDTO.model';
import { ClassCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/classCodeListRequestDTO.model';
import { ClassCodeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/classCodeListResponseDTO.model';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { IpCriteriaDetailDropDownInfoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaDetailDropDownInfoResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CommonCalibrationService {
    constructor (public angularDataService: AngularDataService) {
    }

    getDescriptionListsData(params: DefaultListsForCriteriaRequestDTO): Observable<IpCriteriaDetailDropDownInfoResponseDTO> {
        return this.angularDataService.getDescriptionListsData(params).pipe(map(response => response.body));
    }

    getClassCodeList(params: ClassCodeListRequestDTO): Observable<ClassCodeListResponseDTO> {
        return this.angularDataService.getClassCodeList(params).pipe(map(response => response.body));
    }

    saveOrUpdateCommonCalibration(params: GtCommCritRequestDTO): Observable<GtCommCritResponseDTO> {
        return this.angularDataService.saveOrUpdateCommonCalibration(params).pipe(map(response => response.body));
    }

    deleteCommonCalibration(params: GtCommCritRequestDTO): Observable<GtCommCritResponseDTO> {
        return this.angularDataService.deleteCommonCalibration(params).pipe(map(response => response.body));
    }
}