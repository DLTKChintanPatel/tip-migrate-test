// LINT_TAG 80C8AE6590FCE4AD07C6B4A4B559FE0B63119FBE26A72D7B8F2670DC8F91EE7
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
