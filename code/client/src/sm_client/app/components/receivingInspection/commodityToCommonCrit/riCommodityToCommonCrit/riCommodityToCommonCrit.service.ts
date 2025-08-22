// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GetRiCommodityToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiCommodityToCommonCritListRequestDTO.model';
import { RiCommodityToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommodityToCritSaveOrUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class RiCommodityToCommonCritService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getRiCommodityToCommonCritRelList( params: GetRiCommodityToCommonCritListRequestDTO ) {
        return this.angularDataService.getRiCommodityToCommonCritRelList(params).pipe(
          map(repsonse => repsonse.body)
        )
    }

    riCommodityToCommonCritSaveOrUpdate( params: RiCommodityToCritSaveOrUpdateRequestDTO ) {
        return this.angularDataService.riCommodityToCommonCritSaveOrUpdate(params).pipe(
          map(repsonse => repsonse.body)
        )
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'riCommodityToCommonCritGrid1',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "critCodeEditTemplate",
            },
            {
				"id":	'riCommodityToCommonCritGrid2',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["DESCRIPTION"],
                "cssClass":  'readonly',
            },
            {
				"id":	'riCommodityToCommonCritGrid3',
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang["DISPLAY_ORDER"],
                "sortOrder": 'asc',
                "visible":   false,
                "cssClass":  'readonly',
            },
            {
				"id":	'riCommodityToCommonCritGrid4',
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang["WAREHOUSE"],
                "cellTemplate": "wareHouseViewTemplate",
                "editCellTemplate": "wareHouseEditTemplate",
            },
            {
				"id":	'riCommodityToCommonCritGrid5',
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":  'readonly',
            },
            {
				"id":	'riCommodityToCommonCritGrid6',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
                "cssClass":  'readonly',
            },
            {
				"id":	'riCommodityToCommonCritGrid7',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'date',
                "format":    'M/d/yyyy',
                "cssClass":  'readonly',
            },
            {
				"id":	'riCommodityToCommonCritGrid8',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"],
                "cssClass":  'readonly',
            }
        ]
        return columns;
    }
}

