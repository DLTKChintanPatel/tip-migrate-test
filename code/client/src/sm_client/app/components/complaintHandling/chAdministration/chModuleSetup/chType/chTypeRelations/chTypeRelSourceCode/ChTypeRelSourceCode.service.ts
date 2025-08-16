// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { ChTypeToSourceDeleteRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToSourceDeleteRequestDTO.model';
import { ChTypeToSourceListRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToSourceListRequestDTO.model';
import { ChTypeToSourceListResponseDTO } from '../../../../../../../common/dataservice/dto/chTypeToSourceListResponseDTO.model';
import { ChTypeToSourceSaveUpdateRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToSourceSaveUpdateRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelSourceCodeService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {
    }

    getRelationRecordList(params: ChTypeToSourceListRequestDTO): Observable<ChTypeToSourceListResponseDTO> {
        return this.angularDataService.getChTypeToSourceList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: ChTypeToSourceSaveUpdateRequestDTO): Observable<ChTypeToSourceListResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToSource(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: ChTypeToSourceDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToSource(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelSourceCodeGrid1',
                "alignment": 'center',
                "dataField": 'sourceCode',
                "caption":   lang['SOURCE_CODE'],
                "cellTemplate": "sourceCodeViewTemplate",
                "editCellTemplate": "sourceCodeEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang['ENTER_VALID_SOURCE_CODE']
                    },
                ]
            },
            {
				"id":	'ChTypeRelSourceCodeGrid2',
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'ChTypeRelSourceCodeGrid3',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'ChTypeRelSourceCodeGrid4',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
