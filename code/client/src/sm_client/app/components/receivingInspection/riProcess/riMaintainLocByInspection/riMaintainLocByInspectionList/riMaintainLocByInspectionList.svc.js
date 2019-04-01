// LINT_TAG F473854CC846D88479BF5FAEEE1C8CF86AFF7560369111FF78767EE7F3E33203
'use strict';

class riMaintainLocByInspectionListService {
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
                dataField: 'receiverNum',
                caption: lang.RECEIVER_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'dateRec',
                dataType : 'date',
                caption: lang.DATE_RECEIVED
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
                dataField: 'poNumber',
                caption: lang.PO_NUMBER,
            },
            {            
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {            
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            },
            {            
                alignment: 'center',
                dataField: 'wdsProject',
                caption: lang.PROJECT
            },
            {            
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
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
        return new riMaintainLocByInspectionListService( dataService );
    }
}

riMaintainLocByInspectionListService.factory.$inject = [ 'dataService' ];
export default riMaintainLocByInspectionListService;
