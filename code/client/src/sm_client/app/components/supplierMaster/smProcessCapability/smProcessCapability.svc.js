'use strict';
import $log from 'hlog';

class smProcessCapabilityService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMProcessCapabilityData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            supplier: userData.restrictSupplier,
            businessUnit: userData.businessUnit,
            securityGroups: userData.securityGroups
        }
        return this.dataService.getSMList(request).then(result => result.data);
    }

    getSmTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            businessUnit: userData.businessUnit
        }
        return this.dataService.getSmTypeList(request).then(result => result.data);
    }

    getSmData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            supplierNumber: userData.restrictSupplier,
            siteCode: data.siteCode,
            businessUnit: userData.businessUnit,
            smsn: data.smsn,
            typeRev: data.typeRev,
            smType : data.smType
        }
        return this.dataService.getSmRecord(request).then(result => result.data);
    }

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'supplierNumber',
                caption: lang.PROCESS_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.PROCESS_DESC
            }, 
            {
                alignment: 'center',
                dataField: 'smType',
                caption: lang.CAPABILITY
            }, 
            {
                alignment: 'center',
                dataField: 'smnumber',
                caption: lang.CAPABILITY_DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'smStatus',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.DATE_REVISED
            },
            {            
                alignment: 'center',
                dataField: 'smDateCreat',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getSmTypeListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'type',
                caption: lang.SM_TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.SM_TYPE_DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'typeStyle',
                caption: lang.TYPE_STYLE
            },
            {
                alignment: 'center',
                dataField: 'smTypeClass',
                caption: lang.TYPE_CLASSIFICATION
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
