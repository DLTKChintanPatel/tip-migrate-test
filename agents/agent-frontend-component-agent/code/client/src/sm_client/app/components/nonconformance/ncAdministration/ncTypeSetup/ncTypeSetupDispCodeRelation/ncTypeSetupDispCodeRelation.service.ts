// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { CreateUpdateDeleteNcTypeToDispCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/createUpdateDeleteNcTypeToDispCodeRequestDTO.model';
import { FindFormDispositionCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDispositionCodeRequestDTO.model';
import { FindFormDispositionResponseDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDispositionResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class NcTypeSetupDispCodeRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getNcTypeToDispositionCodeList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: CreateUpdateDeleteNcTypeToDispCodeRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.createUpdateDeleteNcTypeToDispCodeList(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.createUpdateDeleteNcTypeToDispCodeList(params)
            .pipe(map(response => response.body));
    }

    findDispositionCodeList(params: FindFormDispositionCodeRequestDTO): Observable<FindFormDispositionResponseDTO> {
        return this.angularDataService.findDispositionCodeList(params);
    }

    getGridColumns(self) {
        let lang = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupDispCodeRelationGrid1',
                "alignment":    'center',
                "dataField":    'disCode',
                "allowEditing": true,
                "caption":      lang.DISPOSITION_CODE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.domain.disCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'disCode',
                    "displayExpr": 'disCode'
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
