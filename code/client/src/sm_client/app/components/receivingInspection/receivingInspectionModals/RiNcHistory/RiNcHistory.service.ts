// LINT_TAG 477B9F9C5580DEDD436B314EBC8E7A82E74F5F9CA1B49876A2A6F5B3B7A2EF8F
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiNcHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/riNcHistoryRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
@Injectable({
    providedIn: 'root',
})
export class RiNcHistoryService {
    constructor(public angularDataService: AngularDataService) {}

    riGetRiNcHistory(params: RiNcHistoryRequestDTO) {
      
        return this.angularDataService.riGetRiNcHistory(params).pipe(map(response => response.body));
    }

    getRiHistoryGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [{
                "alignment": 'center',
                "dataField": 'iitype',
                "caption": lang['INSPECTION_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption": lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType" : 'date',
                "caption": lang['DATE_INSPECTION_STARTED']
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption": lang['INSPECTED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption": lang['QUANTITY_ACCEPTED']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRtv',
                "caption": lang['QUANTITY_RTV']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption": lang['QUANTITY_NCR']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption": lang['QUANTITY_SCRAPPED']
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption": lang['PO_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType" : 'date',
                "caption": lang['DATE_INSPECTION_COMPLETED']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption": lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'inspStatus',
                "caption": lang['INSPECTION_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption": lang['FACTORY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption": lang['WAREHOUSE']
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption": lang['MANUFACTURER']
            },
            {
                "alignment": 'center',
                "dataField": 'ardNumber',
                "caption": lang['ALTERNATE_REJECTION_DOCUMENT']
            },
        ];
        return columns;
    }

    getNcHistoryGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [{
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "caption": lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption": lang['NC_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption": lang['QUANTITY_NONCONFORMING']
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "caption": lang['NC_SUMMARY']
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType" : 'date',
                "caption": lang['DATE_CREATED']
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "caption": lang['PO_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption": lang['NC_STATUS']
            },
        ];
        return columns;
    }

    
}

