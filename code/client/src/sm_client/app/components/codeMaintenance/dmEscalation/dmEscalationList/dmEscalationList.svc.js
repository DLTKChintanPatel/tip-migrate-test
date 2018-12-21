// LINT_TAG 2A20408B32B662F69EFFDCBA221F81D5F145FA14904CC99F665D5483E5E7AA3F
'use strict';
import $log from 'hlog';

class dmEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmEscalationListService(dataService);
    }
}

dmEscalationListService.factory.$inject = ['dataService'];
export default dmEscalationListService;