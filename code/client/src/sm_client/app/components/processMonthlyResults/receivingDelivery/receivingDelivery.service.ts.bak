'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ReceivingDeliveryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getEarlyLateGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'receivingDeliveryGrid1',
                allowEditing:   false,
                cssClass:       'readonly',
                alignment:      'center',
                dataField:      'daysEarlyLate',
                caption:        lang['DAYS_EARLY_LATE'],
                width:          '55%'
            }, {
                allowEditing:   false,
                cssClass:       'readonly',
                alignment:      'center',
                dataField:      'scaleFactor',
                caption:        lang['SCALE_FACTOR'],
                width:          '45%'
            }
        ];
        return columns;
    }

    getReceivingDeliveryGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'receivingDeliveryGrid2',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'supplier',
                caption: lang['SUPPLIER']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang['SITE_CODE']
            },
            {
				"id":	'receivingDeliveryGrid3',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'receiverNum',
                caption: lang['RECEIVER_NUMBER']
            },
            {
				"id":	'receivingDeliveryGrid4',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang['PART_NUMBER']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang['PO_NUMBER']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang['PO_LINE_NUMBER']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'status',
                caption: lang['STATUS']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'dateRec',
                dataType : 'date',
                caption: lang['DATE_RECEIVED']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'dueDate',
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
                dataField: 'dateCompleted',
                dataType : 'date',
                caption: lang['DATE_COMPLETED']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ratingFactor',
                caption: lang['RATING_FACTOR']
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
            }, {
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
                dataField: 'srLotQty',
                caption: lang['LOT_QUANTITY']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'lotEarly',
                caption: lang['LOTS_EARLY']
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'lotLate',
                caption: lang['LOTS_LATE']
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