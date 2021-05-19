// LINT_TAG 74EA46FD60830873FF198A1F4D5BBD08D2B05EA9712CB05282A745979B41F512
'use strict';
import $log from 'hlog';

class rskProcessingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveRskProcessing(request) {
        return this.dataService.saveRskProcessing(request).then(result => result.data);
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

    getRskClsLetter(request) {
        return this.dataService.getRskClsLetter(request).then(result => result.data);
    }

    getRskTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "dataType":  'string',
                "caption":   lang.RSK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "dataType":  'string',
                "caption":   lang.RSK_TYPE_DESCRIPTION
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

    getRskTypeCurrentList (useRisk) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "useRisk":      useRisk,
            "businessUnit": userData.businessUnit
        };

        return this.dataService.getRskTypeCurrentList( request ).then( result => result.data );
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
        return new rskProcessingService(dataService);
    }
}

rskProcessingService.factory.$inject = [ 'dataService' ];
export default rskProcessingService;
