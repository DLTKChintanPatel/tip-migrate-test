// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ApqTypeRelProcessReportService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getApqProcessReportList(params) {
        return this.angularDataService.getApqProcessReportList(params)
            .pipe(map(response => response.body));
    }

    getRelationRecordList(params) {
        return this.angularDataService.getApqTypeReportTypeRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveApqReportTypeRelRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteApqTypeReportTypeRelRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang, processReportList) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'apqTypeRelProcessReportGrid1',
                "alignment": 'center',
                "dataField": 'apqRptType',
                "caption":   lang.REPORT_SETUP_TYPE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": processReportList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'apqRptType',
                    "displayExpr": 'apqRptType'
                }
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
