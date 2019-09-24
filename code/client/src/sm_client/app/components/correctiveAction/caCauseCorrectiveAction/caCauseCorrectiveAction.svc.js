// LINT_TAG F0D42BF4D2EBF6EEA1D716F1B281970D5684F41D3CE0C3829CEC3318A822C1DE
'use strict';
import $log from 'hlog';

class caCauseCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaDiscrepancy(request) {
        return this.dataService.saveCauseCorrectiveAction(request).then(result => result.data);
    }

    getStandardText(request) {
        return this.dataService.getStandardText(request).then(result => result.data);
    }

    getStandardTextList(request) {
        return this.dataService.getStandardTextList(request).then(result => result.data);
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
        return new caCauseCorrectiveActionService(dataService);
    }
}

caCauseCorrectiveActionService.factory.$inject = [ 'dataService' ];
export default caCauseCorrectiveActionService;
