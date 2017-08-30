'use strict';
import $log from 'hlog';

class supplierQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierQueryGridColumns(lang) {
        let columns = [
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
                dataField: 'supplierStatus',
                caption: lang.SUPPLIER_STATUS 
            }, 
            {
                alignment: 'center',
                dataField: 'parentSupplierID',
                caption: lang.PARENT_SUPPLIER_ID 
            }, 
            {
                alignment: 'center',
                dataField: 'lastReceipt',
                caption: lang.LAST_RECEIPT
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'laborType',
                caption: lang.LABOR_TYPE
            },
            {
                alignment: 'center',
                dataField: 'mrpstatus',
                caption: lang.MRP_STATUS
            }

        ];
        return columns;
    }

    getSupplierListData(){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "queryRequest": null

        }
        return this.dataService.getSupplierListData(request).then(result => result.data);
    }

      static factory(dataService) {
        return new supplierQueryService(dataService);
    }
}

supplierQueryService.factory.$inject = ['dataService'];
export default supplierQueryService;
