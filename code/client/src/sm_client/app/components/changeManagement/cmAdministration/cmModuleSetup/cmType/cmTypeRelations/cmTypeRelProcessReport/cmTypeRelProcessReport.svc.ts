// LINT_TAG 8CF14114CD2E7AD7457E8DD74F1BBD3321B5447B9270F57746D39F76DFF3AA6A
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { CmTypeReportTypeRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeReportTypeRelUpdateSaveRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelReportTypeService {
    constructor (private angularDataService: AngularDataService) {}

    getCmProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getCmProcessReportList(params).pipe(map(response => response.body));
    }
    
    getCmTypeReportTypeRelList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeReportTypeRelList(params).pipe(map(response => response.body));
    }

    updateSaveCmReportTypeRelRecord(params: CmTypeReportTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCmReportTypeRelRecord(params).pipe(map(response => response.body));
    }

    deleteCmTypeReportTypeRelRecord(params: CmTypeReportTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeReportTypeRelRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang, processReportList): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'cmRptType',
                "caption":   lang.REPORT_SETUP_TYPE,
                "lookup":    {
                    "dataSource": processReportList
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}