// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CommCodeLoginIdRelationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeLoginIdRelationListRequestDTO.model';
import { CommCodeLoginIdRelationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeLoginIdRelationUpdateRequestDTO.model';
import { CommCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeUpdateRequestDTO.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
 
export class CommodityCodeLoginIdRelationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listCommodityCodeLoginIdRelations(params: CommCodeLoginIdRelationListRequestDTO) {
        return this.angularDataService.listCommodityCodeLoginIdRelations(params).pipe(
            map(response => response.body)
        )
    }

    saveUpdateCommodityCodeLoginIdRelation(params: CommCodeLoginIdRelationUpdateRequestDTO) {
        return this.angularDataService.saveUpdateCommodityCodeLoginIdRelation(params).pipe(
            map(response => response.body )
        );
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'commodityCodeLoginIdRelationGrid1',
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang['LOGIN_ID'],
                "cellTemplate": "loginIdViewTemplate",
                "editCellTemplate": "loginIdEditTemplate"
            },
            {
				"id":	'commodityCodeLoginIdRelationGrid2',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang['FIRST_NAME'],
                "cssClass":     'readonly'
            },
            {
				"id":	'commodityCodeLoginIdRelationGrid3',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang['LAST_NAME'],
                "cssClass":     'readonly'
            },
            {
				"id":	'commodityCodeLoginIdRelationGrid4',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'phoneNumber',
                "caption":      lang['TELEPHONE_NUMBER'],
                "cssClass":     'readonly'
            },
            {
				"id":	'commodityCodeLoginIdRelationGrid5',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'departmentNumber',
                "caption":      lang['DEPARTMENT_NUMBER'],
                "cssClass":     'readonly'
            },
            {
				"id":	'commodityCodeLoginIdRelationGrid6',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'title',
                "caption":      lang['TITLE_OCCUPATION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'commodityCodeLoginIdRelationGrid7',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "cssClass":     'readonly'
            }
        ]
        return columns;
    }
}

