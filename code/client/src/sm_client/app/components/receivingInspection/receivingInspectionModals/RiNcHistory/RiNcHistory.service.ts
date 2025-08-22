// LINT_TAG 477B9F9C5580DEDD436B314EBC8E7A82E74F5F9CA1B49876A2A6F5B3B7A2EF8F
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiNcHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/riNcHistoryRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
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
				"id":	'RiNcHistoryGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption": lang['SUPPLIER']
            },
            {
				"id":	'RiNcHistoryGrid2',
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType" : 'date',
                "caption": lang['DATE_INSPECTION_STARTED']
            },
            {
				"id":	'RiNcHistoryGrid3',
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption": lang['INSPECTED_BY']
            },
            {
				"id":	'RiNcHistoryGrid4',
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption": lang['QUANTITY_ACCEPTED']
            },
            {
				"id":	'RiNcHistoryGrid5',
                "alignment": 'center',
                "dataField": 'qtyRtv',
                "caption": lang['QUANTITY_RTV']
            },
            {
				"id":	'RiNcHistoryGrid6',
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption": lang['QUANTITY_NCR']
            },
            {
				"id":	'RiNcHistoryGrid7',
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption": lang['QUANTITY_SCRAPPED']
            },
            {
				"id":	'RiNcHistoryGrid8',
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption": lang['PO_NUMBER']
            },
            {
				"id":	'RiNcHistoryGrid9',
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType" : 'date',
                "caption": lang['DATE_INSPECTION_COMPLETED']
            },
            {
				"id":	'RiNcHistoryGrid10',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption": lang['PART_REVISION']
            },
            {
				"id":	'RiNcHistoryGrid11',
                "alignment": 'center',
                "dataField": 'inspStatus',
                "caption": lang['INSPECTION_STATUS']
            },
            {
				"id":	'RiNcHistoryGrid12',
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption": lang['FACTORY_CODE']
            },
            {
				"id":	'RiNcHistoryGrid13',
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption": lang['WAREHOUSE']
            },
            {
				"id":	'RiNcHistoryGrid14',
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption": lang['MANUFACTURER']
            },
            {
				"id":	'RiNcHistoryGrid15',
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
				"id":	'RiNcHistoryGrid16',
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption": lang['NC_NUMBER'],
                "cellTemplate": "navigateToLinkedDocTemplate"
            },
            {
				"id":	'RiNcHistoryGrid17',
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption": lang['QUANTITY_NONCONFORMING']
            },
            {
				"id":	'RiNcHistoryGrid18',
                "alignment": 'center',
                "dataField": 'ncSummary',
                "caption": lang['NC_SUMMARY']
            },
            {
				"id":	'RiNcHistoryGrid19',
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType" : 'date',
                "caption": lang['DATE_CREATED']
            },
            {
				"id":	'RiNcHistoryGrid20',
                "alignment": 'center',
                "dataField": 'ncPo',
                "caption": lang['PO_NUMBER']
            },
            {
				"id":	'RiNcHistoryGrid21',
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption": lang['NC_STATUS']
            },
        ];
        return columns;
    }

}

