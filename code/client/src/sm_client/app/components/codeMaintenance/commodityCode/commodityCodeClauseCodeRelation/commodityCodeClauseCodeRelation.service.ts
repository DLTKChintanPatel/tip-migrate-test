// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GClauseCode } from 'src/sm_client/app/common/dataservice/domain/gClauseCode.model';
import { ClauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model';
import { CommCodeClauseCodeRelationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeClauseCodeRelationListRequestDTO.model';
import { CommCodeClauseCodeRelationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeClauseCodeRelationUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class CommodityCodeClauseCodeRelationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listCommodityCodeClauseCodeRelations(params: CommCodeClauseCodeRelationListRequestDTO) {
        return this.angularDataService.listCommodityCodeClauseCodeRelations(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateCommodityCodeClauseCodeRelation(params: CommCodeClauseCodeRelationUpdateRequestDTO) {
        return this.angularDataService.saveUpdateCommodityCodeClauseCodeRelation(params).pipe(
            map(response => response.body)
        );
    }

    listClauseCodes(params: ClauseCodeListRequestDTO) {
        return this.angularDataService.listClauseCodes(params).pipe(
            map(response => response.body)
        )
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params, false).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>, clauseCodeList?: GClauseCode[]) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'commodityCodeClauseCodeRelationGrid1',
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'clauseCode',
                "caption":      lang['CLAUSE_ID'],
                "lookup":    {
                    "dataSource":  clauseCodeList,
                    "valueExpr":   "clauseCode",
                    "displayExpr": "clauseCode"
                },  
            },
            {
				"id":	'commodityCodeClauseCodeRelationGrid2',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'clauseDesc',
                "caption":      lang['DESCRIPTION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'commodityCodeClauseCodeRelationGrid3',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "cssClass":     'readonly'
            },
            {
				"id":	'commodityCodeClauseCodeRelationGrid4',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "cssClass":     'readonly'
            }

        ]

        return columns;
    }

}

