// LINT_TAG F6581CB24371C720043A14A8CA840D8A2ECFFDAD26801BC9D51AE5A585EA973B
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