'use strict';
import $log from 'hlog';

class smPNCertsService {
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
                caption: lang.PART_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.PART_NUMBER_DESCRIPTION

            }, 
            {
                alignment: 'center',
                dataField: 'smType',
                caption: lang.MFG_PART_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'smnumber',
                caption: lang.CERTIFIED
            }, 
            {
                alignment: 'center',
                dataField: 'smStatus',
                caption: lang.CERT_REV_CODE
            },
            {            
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'smDateCreat',
                caption: lang.DATE_REVISED
            },
            {            
                alignment: 'center',
                dataField: 'smDateReq',
                caption: lang.HOST_ORGANIZATION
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
        return new smPNCertsService(dataService);
    }
}

smPNCertsService.factory.$inject = ['dataService'];
export default smPNCertsService;
