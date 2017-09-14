'use strict';
import $log from 'hlog';

class smAssociatedDocumentsService {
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
                caption: lang.DM_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.DOCUMENT
            }, 
            {
                alignment: 'center',
                dataField: 'smType',
                caption: lang.TITLE
            }, 
            {
                alignment: 'center',
                dataField: 'smnumber',
                caption: lang.DOC_REVISION
            }, 
            {
                alignment: 'center',
                dataField: 'smStatus',
                caption: lang.DM_STATUS
            },
            {            
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.DM_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'smDateCreat',
                caption: lang.CATEGORY
            },
            {            
                alignment: 'center',
                dataField: 'smDateReq',
                caption: lang.DEPARTMENT
            },
            {            
                alignment: 'center',
                dataField: 'type',
                caption: lang.AUTHOR
            }, 
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.OWNER
            }, 
            {
                alignment: 'center',
                dataField: 'typeStyle',
                caption: lang.DATE_REVISED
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
        return new smAssociatedDocumentsService(dataService);
    }
}

smAssociatedDocumentsService.factory.$inject = ['dataService'];
export default smAssociatedDocumentsService;
