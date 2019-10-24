// LINT_TAG F0EBD6FBD0CA124945D15E518D049028B562D1F760730B65FCEEF4E767F4F8F0
'use strict';

class SfeWorkOrderPriorityListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang.PRIORITY_SEQ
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
        return new SfeWorkOrderPriorityListService(dataService);
    }
}

SfeWorkOrderPriorityListService.factory.$inject = [ 'dataService' ];

export default SfeWorkOrderPriorityListService;
