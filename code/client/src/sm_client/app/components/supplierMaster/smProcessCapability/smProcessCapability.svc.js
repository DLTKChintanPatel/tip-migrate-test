'use strict';
import $log from 'hlog';

class smProcessCapabilityService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    loadProcessCapabilities(params) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            loginId: userData.loginId,
            businessUnit: userData.businessUnit,
            // supplierNumber: params.supplier,            
            // siteCode: params.siteCode
            supplierNumber: '9',            
            siteCode: 'MFG SITE1'
        }
        return this.dataService.getProcessCapabilities(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getCapabilities(request){
        return this.dataService.getCapabilities(request).then(result => result.data);
    }

    getProcessCodes(request){
        return this.dataService.getSrProcessCodes(request).then(result => result.data);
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

    getProcessCodesSelectGridColumns(lang){
        let columns = [
           {                        
               alignment: 'center',
               dataField: 'processCode',
               caption: lang.PROCESS_CODE
           }, 
           {
               alignment: 'center',
               dataField: 'processDesc',
               caption: lang.PROCESS_DESC
           }, 
           {
               alignment: 'center',
               dataField: 'processCategory',
               caption: 'Process Category',
           }, 
           {
               alignment: 'center',
               dataField: 'businessUnit',
               caption: lang.BUSINESS_UNIT
           }, 
           {
               alignment: 'center',
               dataField: 'specialProcess',
               caption: 'Special Process'
           }
       ];
       return columns;
   }

    static factory(dataService) {
        return new smProcessCapabilityService(dataService);
    }
}

smProcessCapabilityService.factory.$inject = ['dataService'];
export default smProcessCapabilityService;
