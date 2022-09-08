// LINT_TAG 31C7C543C1667CC955D797207A60ECDA25842A8900DC8F9B9F595F7B9148CCAB
'use strict';
import $log from 'hlog';

class maintainenceListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new maintainenceListService(dataService);
    }
}

maintainenceListService.factory.$inject = [ 'dataService' ];
export default maintainenceListService;