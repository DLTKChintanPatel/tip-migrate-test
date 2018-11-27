// LINT_TAG CD29CF957610A4CE4D160332CDAE04A11F0148A7403CA6ED5A28FAA27A470BB6
'use strict';

class riPriorityByInspectionListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCustomElementByPk(params) {
        return this.dataService.getCustomElementByPk(params).then(result => result.data);
    }

    getListGridColumns(lang, segmentTypeList) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'inspPriority',
                caption: lang.PRIORITY
            },
            {            
                alignment: 'center',
                dataField: 'receiverNum',
                caption: lang.RECEIVER_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER,
            },
            {            
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.PO_LINE_NUMBER,
            },
            {            
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.LOT_QUANTITY
            },
            {            
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {            
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME
            },
            {            
                alignment: 'center',
                dataField: 'dueDate',
                caption: lang.DATE_MRP_NEEDED
            },
            {            
                alignment: 'center',
                dataField: 'dateRec',
                caption: lang.DATE_RECEIVED
            },
            {            
                alignment: 'center',
                dataField: 'inspStatus',
                caption: lang.STATUS
            },
            {            
                alignment: 'center',
                dataField: 'wdsProject',
                caption: lang.PROJECT
            },
            {            
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            }
        ]
        return columns;
    }

    static factory ( dataService ) {
        return new riPriorityByInspectionListService( dataService );
    }
}

riPriorityByInspectionListService.factory.$inject = [ 'dataService' ];
export default riPriorityByInspectionListService;
