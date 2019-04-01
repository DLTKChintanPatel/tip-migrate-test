// LINT_TAG 97EF88C6173B61821B64FEAEC3946537544A2949F5811D18ACDBE72129F9C7F7
'use strict';
import $log from 'hlog';

class smSupplierRecoveryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMListData() {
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
                caption: lang.CA_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.REFERENCE_DOCUMENT
            }, 
            {
                alignment: 'center',
                dataField: 'smType',
                caption: lang.DOCUMENT_TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'smnumber',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'smStatus',
                caption: lang.ENTERED_BY
            },
            {            
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.ENTERED_BY_NAME
            },
            {            
                alignment: 'center',
                dataField: 'smDateCreat',
                dataType : 'date',
                caption: lang.DATE_ADDED
            },
            {            
                alignment: 'center',
                dataField: 'smDateReq',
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
        return new smSupplierRecoveryService(dataService);
    }
}

smSupplierRecoveryService.factory.$inject = ['dataService'];
export default smSupplierRecoveryService;
