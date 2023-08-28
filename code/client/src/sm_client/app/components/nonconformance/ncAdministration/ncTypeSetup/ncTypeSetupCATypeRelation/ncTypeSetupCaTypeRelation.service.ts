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
export class NcTypeSetupCaTypeRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getNcTypeCaRelation(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateNcTypeCaRelation(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.updateNcTypeCaRelation(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(self) {
        let lang = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupCaTypeRelationGrid1',
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE,
                "allowEditing": true,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.caTypeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'type',
                    "displayExpr": 'type'
                }
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION,
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "allowEditing": false,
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
