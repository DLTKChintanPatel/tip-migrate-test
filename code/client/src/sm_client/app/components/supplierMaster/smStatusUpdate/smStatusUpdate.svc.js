'use strict';
import $log from 'hlog';

class smStatusUpdateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    loadSupplierStatus(request) {
        return this.dataService.getSupplierStatus(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getCapabilities(request){
        return this.dataService.getCapabilities(request).then(result => result.data);
    }

    getSupplierStatusList(request){
        return this.dataService.getSupplierStatusList(request).then(result => result.data);
    }
    
    saveProcessCapability(request, hideLoadPanel){
        return this.dataService.updateProcessCapabilities(request, hideLoadPanel).then(result => result.data);
    } 

    getListGridColumns(lang){
         let columns = [
            {            
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            }, 
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'processDescription',
                caption: lang.PROCESS_DESC
            }, 
            {
                alignment: 'center',
                dataField: 'status',
                caption: lang.CAPABILITY,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.status? options.data.status : "";
                }
            }, 
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'statusDescription',
                caption: lang.CAPABILITY_DESCRIPTION
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'processSpec',
                caption: lang.PROCESS_SPECIFICATION
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'processSRev',
                caption: lang.PROCESS_REVISION
            }, 
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'processCategory',
                caption: lang.PROCESS_CATEGORY_CODE
            }, 
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'processIntS',
                caption: lang.PROCESS_INTERNAL_SPECIFICATION
            }, 
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'processIntSRev',
                caption: lang.PROCESS_INTERNAL_SPECIFICATION_REV
            }, 
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.REVISED_BY
            },
            {          
                allowEditing: false,
                cssClass: 'readonly',  
                alignment: 'center',
                dataField: 'addDate',
                caption: lang.DATE_REVISED
            },
            {            
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getSupplierStatusGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'supplierStatus',
                caption: lang.SM_SUPPLIER_STATUS
            }, 
            {
                alignment: 'center',
                dataField: 'newStatus',
                caption: lang.SM_MRP_STATUS
            }, 
            {
                alignment: 'center',
                dataField: 'statusDescription',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'creason',
                caption: lang.REASON_STATUS_CHANGED
            }, 
            {
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'CDatetime',
                caption: lang.DATE_REVISED
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smStatusUpdateService(dataService);
    }
}

smStatusUpdateService.factory.$inject = ['dataService'];
export default smStatusUpdateService;
