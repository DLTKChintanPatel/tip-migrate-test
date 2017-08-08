'use strict';
import $log from 'hlog';

class ncListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getNcListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier": userData.restrictSupplier,
            "businessUnit": "JJ1"//userData.businessUnit
        }
        return this.dataService.getNcList(request).then(result => result.data);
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
                dataField: 'ncNumber',
                caption: lang.NC_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'ncType',
                caption: lang.TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.STATUS
            },
            {            
                alignment: 'center',
                dataField: 'ncPartNumber',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'ncDateCreated',
                caption: lang.DATE_CREATED
            },
            {            
                alignment: 'center',
                dataField: 'ncDateClosed',
                caption: lang.NC_DATE_CLOSED
            },
            {            
                alignment: 'center',
                dataField: 'ncSummary',
                caption: lang.NC_SUMMARY
            },
            {            
                alignment: 'center',
                dataField: 'ncPo',
                caption: lang.NC_PO
            },
            {            
                alignment: 'center',
                dataField: 'ncLn',
                caption: lang.NC_PO_LN
            },
            {            
                alignment: 'center',
                dataField: 'ncTypeRev',
                visible: false
            },
        ];
        return columns;
    }

    //  getCaData(param) {
    //     let userData = this.dataService.getUser().getUserData();
    //     let request = {
    //         "supplier": userData.restrictSupplier,
    //         "businessUnit": userData.businessUnit,
    //         "casn": param.data.casn,
    //         "typeRev": param.data.caTypeRev

    //     }
    //     return this.dataService.getCaRecord(request).then(result => result.data);
    // }

      static factory(dataService) {
        return new ncListService(dataService);
    }
}

ncListService.factory.$inject = ['dataService'];
export default ncListService;
