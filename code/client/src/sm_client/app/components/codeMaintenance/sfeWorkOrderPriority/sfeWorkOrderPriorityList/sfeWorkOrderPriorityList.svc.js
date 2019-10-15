// LINT_TAG B33C4F1148503C34DD213324026C5FDBD114E39CF9DDC4A8DCBA0A3967EB55B6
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
