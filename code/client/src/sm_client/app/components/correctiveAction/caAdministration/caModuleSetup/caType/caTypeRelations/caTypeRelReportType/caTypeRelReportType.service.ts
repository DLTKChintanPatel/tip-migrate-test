'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})

export class CaTypeRelReportTypeService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getCaReportTypeList(params) {
        return this.angularDataService.getCaReportTypeList(params);
            .pipe(map(response => response.body));
    }

    getRelationRecordList(params) {
        return this.angularDataService.getCaTypeReportTypeRelList(params);
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveCaReportTypeRelRecord(params);
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteCaTypeReportTypeRelRecord(params);
            .pipe(map(response => response.body));
    }

    getGridColumns(self) {
        let lang = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'caTypeRelReportTypeGrid1',
                "alignment":    'center',
                "dataField":    'caRptType',
                "allowEditing": true,
                "caption":      lang.REPORT_SETUP_TYPE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.reportTypeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'caRptType',
                    "displayExpr": 'caRptType'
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
