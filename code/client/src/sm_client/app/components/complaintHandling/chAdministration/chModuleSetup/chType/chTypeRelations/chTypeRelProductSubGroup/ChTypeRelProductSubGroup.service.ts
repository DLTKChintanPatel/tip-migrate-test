// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { ChTypeToProductSubgroupDeleteRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductSubgroupDeleteRequestDTO.model';
import { ChTypeToProductSubgroupListRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductSubgroupListRequestDTO.model';
import { ChTypeToProductSubgroupListResponseDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductSubgroupListResponseDTO.model';
import { ChTypeToProductSubgroupSaveUpdateRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToProductSubgroupSaveUpdateRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelProductSubgroupService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {

    }

    getRelationRecordList(params: ChTypeToProductSubgroupListRequestDTO): Observable<ChTypeToProductSubgroupListResponseDTO> {
        return this.angularDataService.getChTypeToProductSubGroupList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: ChTypeToProductSubgroupSaveUpdateRequestDTO): Observable<ChTypeToProductSubgroupListResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToProductSubGroup(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: ChTypeToProductSubgroupDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToProductSubGroup(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelProductSubGroupGrid1',
                alignment: 'center',
                dataField: 'productSubgroup',
                caption: lang['PRODUCT_SUB_GROUP'],
                "cellTemplate": "productSubgroupViewTemplate",
                "editCellTemplate": "productSubgroupEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang['ENTER_VALID_PRODUCT_SUB_GROUP']
                    },
                ]
            },
            {
				"id":	'ChTypeRelProductSubGroupGrid2',
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION'],
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
				"id":	'ChTypeRelProductSubGroupGrid3',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelProductSubGroupGrid4',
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
