// LINT_TAG 3DE71BB943D473BFE7682AE87F006070CADDD2DAB3E6067571413A8A85765DA6
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SelectSiRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/selectSiRecordRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class RiSelectSIService {

    constructor(public angularDataService: AngularDataService) {}
    
    getSiRecordsByPOWithRemainingQty(params:SelectSiRecordRequestDTO) {
        return this.angularDataService.getSiRecordsByPOWithRemainingQty(params).pipe(map(response => response.body));
    }
    getRiSelectSIGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'riSelectSIGrid1',
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":  lang['RECEIVER_NUMBER']
            },
            {
				"id":	'riSelectSIGrid2',
                "alignment": 'center',
                "dataField": 'risn',
                "caption":  lang['RISN']
            },
            {
				"id":	'riSelectSIGrid3',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":  lang['SUPPLIER']
            },
            {
				"id":	'riSelectSIGrid4',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":  lang['PART_NUMBER']
            },
            {
				"id":	'riSelectSIGrid5',
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":  lang['PO_NUMBER']
            },
            {
				"id":	'riSelectSIGrid6',
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":  lang['RELEASE_NUMBER']
            },
            {
				"id":	'riSelectSIGrid7',
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":  lang['PO_LINE_NUMBER']
            },
            {
				"id":	'riSelectSIGrid8',
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":  lang['LOT_QTY']
            },
            {
				"id":	'riSelectSIGrid9',
                "alignment": 'center',
                "dataField": 'srcTotalQtyRcvd',
                "caption":  lang['TOTAL_QUANTITY_RECEIVED']
            },
            {
				"id":	'riSelectSIGrid10',
                "alignment": 'center',
                "dataField": 'srcRmainQtyAcpt',
                "caption":  lang['REMAINING_QUANTITY_ACCEPTED']
            }
        ];
        return columns;
    }
}

