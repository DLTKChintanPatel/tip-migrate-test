'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { GtCommCritRequestDTO } from '../../../common/dataservice/dto/gtCommCritRequestDTO.model';
import { GtCommCritResponseDTO } from '../../../common/dataservice/dto/gtCommCritResponseDTO.model';
import { ClassCodeListRequestDTO } from '../../../common/dataservice/dto/classCodeListRequestDTO.model';
import { ClassCodeListResponseDTO } from '../../../common/dataservice/dto/classCodeListResponseDTO.model';
import { DefaultListsForCriteriaRequestDTO } from '../../../common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { IpCriteriaDetailDropDownInfoResponseDTO } from '../../../common/dataservice/dto/ipCriteriaDetailDropDownInfoResponseDTO.model';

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

    getCommonCalibration(params: GtCommCritRequestDTO): Observable<GtCommCritResponseDTO> {
        return this.angularDataService.findCommonCriteriaList(params);
    }
}