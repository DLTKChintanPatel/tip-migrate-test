// LINT_TAG 5E7C9B1313D260F7BC8FB38A9DEC54C5B9337726BAA587D97C54C445D9871C24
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
        return this.dataService.getDmTypeDocumentList( request ).then( result => result.data );
    }

    getDMTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new dmTypeListService(dataService);
    }
}

dmTypeListService.factory.$inject = [ 'dataService' ];
export default dmTypeListService;