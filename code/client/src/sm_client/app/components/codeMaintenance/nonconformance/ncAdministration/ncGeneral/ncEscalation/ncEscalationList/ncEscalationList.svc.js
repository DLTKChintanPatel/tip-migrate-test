// LINT_TAG 4841CBAEDAEDF7AE4CC770E9BE8D4DD114156CFB6AFAFD063DC9BC67458D8E39
'use strict';
import $log from 'hlog';

class ncEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncEscalationListService(dataService);
    }
}

ncEscalationListService.factory.$inject = ['dataService'];
export default ncEscalationListService;