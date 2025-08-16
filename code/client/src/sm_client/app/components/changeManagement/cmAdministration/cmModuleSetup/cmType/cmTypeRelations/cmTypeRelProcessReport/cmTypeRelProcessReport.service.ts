// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { CmProcessReport } from '../../../../../../../common/dataservice/domain/cmProcessReport.model';
import { BaseRequestDTO } from '../../../../../../../common/dataservice/dto/baseRequestDTO.model';
import { CmTypeReportTypeRelUpdateSaveRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeReportTypeRelUpdateSaveRequestDTO.model';
import { CmTypeRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelProcessReportService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) { }

    getCmProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getCmProcessReportList(params).pipe(map(response => response.body));
    }

    getRelationRecordList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeReportTypeRelList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: CmTypeReportTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCmReportTypeRelRecord(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: CmTypeReportTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeReportTypeRelRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>, processReportList: string[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'cmRptType',
                "caption":   lang['REPORT_SETUP_TYPE'],
                "lookup":    {
                    "dataSource": processReportList
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "dataType":     'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
