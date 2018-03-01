'use strict';
import $log from 'hlog';

class caListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // TODO Remove
    getCAListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            loginId: userData.loginId,
            supplier: userData.restrictSupplier,
            suppliers: userData.suppliers,
            businessUnit: userData.businessUnit,
            securityGroups: userData.securityGroups
        }
        return this.dataService.getCAList(request).then(result => result.data);
    }

    getCaTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            businessUnit: userData.businessUnit
        }
        return this.dataService.getCaTypeList(request).then(result => result.data);
    }

    getCaData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            supplierNumber: userData.restrictSupplier,
            siteCode: data.siteCode,
            businessUnit: userData.businessUnit,
            casn: data.casn,
            typeRev: data.typeRev,
            caType : data.caType,
            loginId: userData.loginId,
            isCaViewOnly: data.isCaViewOnly
        }
        return this.dataService.getCaRecord(request).then(result => result.data);
    }

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'caSupplier',
                caption: lang.SUPPLIER
            },
            {            
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSSINESS_UNIT
            }, 
            {
                alignment: 'center',
                dataField: 'caType',
                caption: lang.TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'canumber',
                caption: lang.CA_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'caStatus',
                caption: lang.STATUS
            },
            {            
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.MFG_PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'caDateCreat',
                caption: lang.DATE_CREATED
            },
            {            
                alignment: 'center',
                dataField: 'dateClosed',
                caption: lang.DATE_CLOSED
            },
            {            
                alignment: 'center',
                dataField: 'caDateReq',
                caption: lang.DATE_RESPONSE_DUE
            },
            {            
                alignment: 'center',
                dataField: 'caSummary',
                caption: lang.CA_SUMMARY
            },
            {            
                alignment: 'center',
                dataField: 'caPn',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'caPo',
                caption: lang.PO_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'caLn',
                caption: lang.PO_LINE_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUM
            }
        ];
        return columns;
    }

    getCaTypeListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'type',
                caption: lang.CA_TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.CA_TYPE_DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'typeStyle',
                caption: lang.TYPE_STYLE
            },
            {
                alignment: 'center',
                dataField: 'caTypeClass',
                caption: lang.TYPE_CLASSIFICATION
            } 
        ];
        return columns;
    }

      static factory(dataService) {
        return new caListService(dataService);
    }
}

caListService.factory.$inject = ['dataService'];
export default caListService;
