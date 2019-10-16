// LINT_TAG B1854BAA1E6A1748F6321B096F599961576D21297130C8B69D8A93BEF1B34097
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
