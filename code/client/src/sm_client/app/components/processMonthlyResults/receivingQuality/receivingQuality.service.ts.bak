'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ReceivingQualityService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getReceivingQualityGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'receivingQualityGrid1',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang['SUPPLIER']
            },
            {
				"id":	'receivingQualityGrid2',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
				"id":	'receivingQualityGrid3',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'receiverNum',
                "caption":      lang['RECEIVER_NUMBER']
            },
            {
				"id":	'receivingQualityGrid4',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lotQty',
                "caption":      lang['LOT_QUANTITY']
            },
            {
				"id":	'receivingQualityGrid5',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qtyAccepted',
                "caption":      lang['QUANTITY_ACCEPTED']
            },
            {
				"id":	'receivingQualityGrid6',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qtyRejected',
                "caption":      lang['QUANTITY_REJECTED']
            },
            {
				"id":	'receivingQualityGrid7',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qtyScrap',
                "caption":      lang['QUANTITY_SCRAPPED']
            },
            {
				"id":	'receivingQualityGrid8',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dateRec',
                "dataType":     'date',
                "caption":      lang['DATE_RECEIVED']
            },
            {
				"id":	'receivingQualityGrid9',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER']
            },
            {
				"id":	'receivingQualityGrid10',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dueDate',
                "dataType":     'date',
                "caption":      lang['DATE_MRP_NEEDED']
            },
            {
				"id":	'receivingQualityGrid11',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'poNumber',
                "caption":      lang['PO_NUMBER']
            },
            {
				"id":	'receivingQualityGrid12',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineNumber',
                "caption":      lang['PO_LINE_NUMBER']
            },
            {
				"id":	'receivingQualityGrid13',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dateCompleted',
                "dataType":     'date',
                "caption":      lang['DATE_COMPLETED']
            },
            {
				"id":	'receivingQualityGrid14',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qmiOverall',
                "caption":      lang['QUALITATIVE_RATING']
            },
            {
				"id":	'receivingQualityGrid15',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

}