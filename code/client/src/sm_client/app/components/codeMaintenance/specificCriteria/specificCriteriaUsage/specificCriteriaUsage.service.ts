'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CriteriaUsageListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaUsageListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class SpecificCriteriaUsageService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpCriteriaUsageList(params: CriteriaUsageListRequestDTO) {
        return this.angularDataService.getIpCriteriaUsageList(params)
            .pipe(map(response => response.body));
    }

    getSpecificCriteriaUsageGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRITERIA_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'ipsn',
                "caption":   lang['IPSN']
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang['WORK_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  "datetime",
                "caption":   lang['DATE_INSPECTION_STARTED']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang['DATE_INSP_COMPLETE']
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ];
        return columns;
    }

}
