// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { ChTypeToProductGroupDeleteRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductGroupDeleteRequestDTO.model';
import { ChTypeToProductGroupListRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductGroupListRequestDTO.model';
import { ChTypeToProductGroupListResponseDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductGroupListResponseDTO.model';
import { ChTypeToProductGroupSaveUpdateRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductGroupSaveUpdateRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelProductGroupService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {

    }

    getRelationRecordList(params: ChTypeToProductGroupListRequestDTO): Observable<ChTypeToProductGroupListResponseDTO> {
        return this.angularDataService.getChTypeToProductGroupList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: ChTypeToProductGroupSaveUpdateRequestDTO): Observable<ChTypeToProductGroupListResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToProductGroup(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: ChTypeToProductGroupDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToProductGroup(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelProductGroupGrid1',
                alignment: 'center',
                dataField: 'productGroup',
                caption: lang['PRODUCT_GROUP'],
                "cellTemplate": "productGroupViewTemplate",
                "editCellTemplate": "productGroupEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang['ENTER_VALID_PRODUCT_GROUP']
                    },
                ]
            },
            {
				"id":	'ChTypeRelProductGroupGrid2',
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION'],
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
				"id":	'ChTypeRelProductGroupGrid3',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelProductGroupGrid4',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            }
        ];
        return columns;
    }
}
