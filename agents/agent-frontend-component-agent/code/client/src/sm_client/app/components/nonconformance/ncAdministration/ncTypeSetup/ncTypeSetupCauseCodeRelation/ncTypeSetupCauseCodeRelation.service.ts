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
export class NcTypeSetupCauseCodeRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        // Use appropriate api call
        return this.angularDataService.getNcTypeToCauseCodeList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.createUpdateDeleteNcTypeToCauseCodeList(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.createUpdateDeleteNcTypeToCauseCodeList(params)
            .pipe(map(response => response.body));
    }

    findCauseCodeList(params) {
        return this.angularDataService.findCauseCodeList(params);
    }

    getGridColumns(self) {
        let lang = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupCauseCodeRelationGrid1',
                "alignment":    'center',
                "dataField":    'causeCode',
                "allowEditing": true,
                "caption":      lang.CAUSE_CODE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.domain.causeCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'causeCode',
                    "displayExpr": 'causeCode'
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
