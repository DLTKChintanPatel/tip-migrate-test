// LINT_TAG E2EB3E4334E3312BC5B2FE4CED81D0E75B9D83062D10A2B016CD1766BC48670E
'use strict';
import $log from 'hlog';

class caDiscrepancyService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaDiscrepancy(request) {
        return this.dataService.saveCaDiscrepancy(request).then(result => result.data);
    }

    getStandardText(request) {
        return this.dataService.getStandardText(request).then(result => result.data);
    }

    getStandardTextList(request) {
        return this.dataService.getStandardTextList(request).then(result => result.data);
    }

    getNextDateInRange(request) {
        return this.dataService.getNextDateInRange(request).then(result => result.data);
    }

    getCaTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    getCaTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getCaTypeList( request ).then( result => result.data );
    }

    getStandardTextGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "caption":   lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new caDiscrepancyService(dataService);
    }
}

caDiscrepancyService.factory.$inject = [ 'dataService' ];
export default caDiscrepancyService;
