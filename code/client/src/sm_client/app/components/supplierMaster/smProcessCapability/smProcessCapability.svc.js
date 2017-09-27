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

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'processDescription',
                caption: lang.PROCESS_DESC
            }, 
            {
                alignment: 'center',
                dataField: 'status',
                caption: lang.CAPABILITY
            }, 
            {
                alignment: 'center',
                dataField: 'statusDescription',
                caption: lang.CAPABILITY_DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'addDate',
                caption: lang.DATE_REVISED
            },
            {            
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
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
