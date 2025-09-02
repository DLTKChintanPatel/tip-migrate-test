'use strict';
import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class PoDeliveryService {
    constructor() {
    }

    getEarlyLateGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'poDeliveryGrid1',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'daysEarlyLate',
                "caption":      lang['DAYS_EARLY_LATE']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'scaleFactor',
                "caption":      lang['SCALE_FACTOR']
            }
        ];
        return columns;
    }

    getPODeliveryGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'poDeliveryGrid2',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'supplier',
                caption: lang['SUPPLIER']
            },
            {
				"id":	'poDeliveryGrid3',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang['SITE_CODE']
            },
            {
				"id":	'poDeliveryGrid4',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang['PO_NUMBER']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang['RELEASE_NUMBER']
            },{
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'poLine',
                caption: lang['PO_LINE_NUMBER']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'shipmentNum',
                caption: lang['SHIPMENT_NUMBER']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'dateMrpPromised',
                dataType : 'date',
                caption: lang['DATE_MRP_NEEDED']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'scheduleDate',
                dataType : 'date',
                caption: lang['DATE_SCHEDULED']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'dateOrgPromised',
                dataType : 'date',
                caption: lang['DATE_ORIGINALLY_PROMISED']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyOrdered',
                caption: lang['QUANTITY_ORDERED']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyReceived',
                caption: lang['QUANTITY_RECEIVED']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'daysEarly',
                caption: lang['DAYS_EARLY']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'daysLate',
                caption: lang['DAYS_LATE']
            },  {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyEarly',
                caption: lang['QUANTITY_EARLY']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyLate',
                caption: lang['QUANTITY_LATE']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyOutstanding',
                caption: lang['QUANTITY_OUTSTANDING']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'partialCredit',
                caption: lang['PARTIAL_CREDIT']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

}