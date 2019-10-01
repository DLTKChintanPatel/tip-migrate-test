// LINT_TAG 74EA46FD60830873FF198A1F4D5BBD08D2B05EA9712CB05282A745979B41F512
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

    getCaClsLetter(request) {
        return this.dataService.getCaClsLetter(request).then(result => result.data);
    }

    getCaTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "dataType":  'string',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "dataType":  'string',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "dataType":  'string',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "dataType":  'string',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    getCaTypeCurrentList (useRisk) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "useRisk":      useRisk,
            "businessUnit": userData.businessUnit
        };

        return this.dataService.getCaTypeCurrentList( request ).then( result => result.data );
    }

    getStandardTextGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "dataType":  'string',
                "caption":   lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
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
