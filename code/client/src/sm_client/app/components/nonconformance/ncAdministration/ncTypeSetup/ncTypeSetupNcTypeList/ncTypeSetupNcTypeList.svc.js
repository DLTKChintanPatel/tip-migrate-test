// LINT_TAG 7D78B9C51D9A894989B712AB4C776A8180931855A4EE318DEB4EBED35734AACE
'use strict';
import $log from 'hlog';

class ncTypeSetupNcTypeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getNcTypeListForCodeMaintenance( request ).then( result => result.data );
    }

    getNcTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'typeAdmin',
                "caption":   lang.ADMINISTRATOR
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new ncTypeSetupNcTypeListService(dataService);
    }
}

ncTypeSetupNcTypeListService.factory.$inject = ['dataService'];
export default ncTypeSetupNcTypeListService;