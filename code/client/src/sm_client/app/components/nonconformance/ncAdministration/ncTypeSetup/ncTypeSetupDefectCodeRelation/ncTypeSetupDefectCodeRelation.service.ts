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
export class NcTypeSetupDefectCodeRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getNcTypeToDefectCodeList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.createUpdateDeleteNcTypeToDefectCodeList(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.createUpdateDeleteNcTypeToDefectCodeList(params)
            .pipe(map(response => response.body));
    }

    getDefectCodesList(params) {
        return this.angularDataService.getDefectCodesList(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(self) {
        let lang = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupDefectCodeRelationGrid1',
                "alignment":    'center',
                "dataField":    'defectCode',
                "allowEditing": true,
                "caption":      lang.DEFECT_CODE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.domain.defectCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'defectCode',
                    "displayExpr": 'defectCode'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.WHO_MODIFIED,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "dataType":     "date",
                "caption":      lang.DATE_MODIFIED,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
