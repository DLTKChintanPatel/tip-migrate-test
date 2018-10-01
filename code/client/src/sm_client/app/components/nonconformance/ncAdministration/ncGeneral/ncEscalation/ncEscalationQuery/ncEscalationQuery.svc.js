// LINT_TAG B943BDB74708B00B9B4B086AA2947087A4E566F6BC3C85106934E399670E2E34
'use strict';
import $log from 'hlog';

class ncEscalationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncEscalationQueryService(dataService);
    }
}

ncEscalationQueryService.factory.$inject = ['dataService'];
export default ncEscalationQueryService;