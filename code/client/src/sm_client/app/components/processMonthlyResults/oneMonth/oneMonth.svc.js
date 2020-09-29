// LINT_TAG 15D0B7E19D77A69C6C658C079ABB41529EC5ACACE12F90ACB06194E4AED226FE

'use strict';
import $log from 'hlog';

class OneMonthService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new OneMonthService(dataService);
    }
}

OneMonthService.factory.$inject = [ 'dataService' ];
export default OneMonthService;

