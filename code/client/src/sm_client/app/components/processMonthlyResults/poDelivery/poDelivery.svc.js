// LINT_TAG B7534D3B4FA1CF7BD7C951FE6284245E600799053EFC67B86F634901C2B829AE
'use strict';
import $log from 'hlog';

class PODeliveryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getEarlyLateGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'daysEarlyLate',
                "caption":      lang.DAYS_EARLY_LATE
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'scaleFactor',
                "caption":      lang.SCALE_FACTOR
            }
        ];
        return columns;
    }
    getPODeliveryGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUMBER
            },{
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'poLine',
                caption: lang.PO_LINE_NUMBER
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'shipmentNum',
                caption: lang.SHIPMENT_NUMBER
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'dateMrpPromised',
                dataType : 'date',
                caption: lang.DATE_MRP_NEEDED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'scheduleDate',
                dataType : 'date',
                caption: lang.DATE_SCHEDULED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'dateOrgPromised',
                dataType : 'date',
                caption: lang.DATE_ORIGINALLY_PROMISED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyOrdered',
                caption: lang.QUANTITY_ORDERED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyReceived',
                caption: lang.QUANTITY_RECEIVED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'daysEarly',
                caption: lang.DAYS_EARLY
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'daysLate',
                caption: lang.DAYS_LATE
            },  {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyEarly',
                caption: lang.QUANTITY_EARLY
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyLate',
                caption: lang.QUANTITY_LATE
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'qtyOutstanding',
                caption: lang.QUANTITY_OUTSTANDING
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'partialCredit',
                caption: lang.PARTIAL_CREDIT
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new PODeliveryService(dataService);
    }
}

PODeliveryService.factory.$inject = [ 'dataService' ];
export default PODeliveryService;

