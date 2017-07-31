'use strict';
import $log from 'hlog';

class caListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCAListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier": userData.restrictSupplier,
            "businessUnit": userData.businessUnit
        }
        return this.dataService.getCAList(request).then(result => result.data);
    }

    getListGridColumns(lang){
         let columns = [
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
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'caDateCreat',
                caption: lang.DATE_CREATED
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
            }
        ];
        return columns;
    }

     getCaData(param) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier": userData.restrictSupplier,
            "businessUnit": userData.businessUnit,
            "casn": param.data.casn,
            "typeRev": param.data.caTypeRev

        }
        return this.dataService.getCaRecord(request).then(result => result.data);
    }

      static factory(dataService) {
        return new caListService(dataService);
    }
}

caListService.factory.$inject = ['dataService'];
export default caListService;
