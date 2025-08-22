'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiCriteriaUsageListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaUsageListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiSpecificCriteriaUsageService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getRiCriteriaUsageList(params: RiCriteriaUsageListRequestDTO) {
        return this.angularDataService.getRiCriteriaUsageList(params)
            .pipe(map(response => response.body));
    }

    getRiSpecificCriteriaUsageGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang['SPECIFIC_CRITERIA_CODE']
            },
            {            
                alignment: 'center',
                dataField: 'revision',
                caption: lang['CRITERIA_REVISION']
            },  
            {
                alignment: 'center',
                dataField: 'risn',
                caption: lang['RISN']
            }, 
            {
                alignment: 'center',
                dataField: 'receiverNum',
                caption: lang['RECEIVER_NUMBER']
            }, 
            {
                alignment: 'center',
                dataField: 'inspStatus',
                caption: lang['INSPECTION_STATUS']
            }, 
            {
                alignment: 'center',
                dataField: 'dateRec',
                dataType : 'date',
                caption: lang['DATE_RECEIVED']
            }, 
            {
                alignment: 'center',
                dataField: 'dateInsp',
                dataType : 'date',
                caption: lang['DATE_INSPECTION_STARTED']
            },
                        {
                alignment: 'center',
                dataField: 'dateCompleted',
                dataType : 'date',
                caption: lang['DATE_INSPECTION_COMPLETED']
            },
            {
                alignment: 'center',
                dataField: 'whoResp',
                caption: lang['INSPECTED_BY']
            }, 
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang['SUPPLIER']
            }, 
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang['SITE_CODE']
            }, 
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang['PART_NUMBER']
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            }, 
        ];
        return columns;
    }

}
