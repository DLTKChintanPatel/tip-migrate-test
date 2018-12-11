// LINT_TAG 7D78B9C51D9A894989B712AB4C776A8180931855A4EE318DEB4EBED35734AACE
'use strict';
import $log from 'hlog';

class dmTypeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getDMTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getDmTypeList( request ).then( result => result.data );
    }

    getDMTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.DM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DM_TYPE_LIST
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.DM_TYPE_FILTER
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new dmTypeListService(dataService);
    }
}

dmTypeListService.factory.$inject = ['dataService'];
export default dmTypeListService;