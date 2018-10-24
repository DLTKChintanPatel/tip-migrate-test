// LINT_TAG 63128ED63E205E2FE350F2EC6E6994E930069E570D77EE31EE127DD8469CDF54
'use strict';

class factoryCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeFormViewService( dataService );
    }
}

factoryCodeFormViewService.factory.$inject = [ 'dataService' ];
export default factoryCodeFormViewService;
