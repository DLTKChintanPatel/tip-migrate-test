'use strict';
import $log from 'hlog';

class smPartStatusService {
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
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'smType',
                caption: lang.COMMODITY_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'smnumber',
                caption: lang.SM_SUPPLIER_STATUS
            }, 
            {
                alignment: 'center',
                dataField: 'smStatus',
                caption: lang.PART_STATUS_EFFECTIVE_FROM
            },
            {            
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.PART_STATUS_EFFECTIVE_TO
            },
            {            
                alignment: 'center',
                dataField: 'smDateCreat',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'smDateReq',
                caption: lang.DATE_REVISED
            },
            {            
                alignment: 'center',
                dataField: 'smDateCreat',
                caption: lang.HOST_ORGANIZATION
            },
            {            
                alignment: 'center',
                dataField: 'smDateReq',
                caption: lang.BU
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
        return new smPartStatusService(dataService);
    }
}

smPartStatusService.factory.$inject = ['dataService'];
export default smPartStatusService;
