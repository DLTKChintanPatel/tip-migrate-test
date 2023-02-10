'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../common/dataservice/angularDataService.service";
import {TipGridColumn} from "../../tipBasicComponents/grid/grid.types";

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
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang['SUPPLIER']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'receiverNum',
                "caption":      lang['RECEIVER_NUMBER']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lotQty',
                "caption":      lang['LOT_QUANTITY']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qtyAccepted',
                "caption":      lang['QUANTITY_ACCEPTED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qtyRejected',
                "caption":      lang['QUANTITY_REJECTED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qtyScrap',
                "caption":      lang['QUANTITY_SCRAPPED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dateRec',
                "dataType":     'date',
                "caption":      lang['DATE_RECEIVED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dueDate',
                "dataType":     'date',
                "caption":      lang['DATE_MRP_NEEDED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'poNumber',
                "caption":      lang['PO_NUMBER']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineNumber',
                "caption":      lang['PO_LINE_NUMBER']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dateCompleted',
                "dataType":     'date',
                "caption":      lang['DATE_COMPLETED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'qmiOverall',
                "caption":      lang['QUALITATIVE_RATING']
            },
            {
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