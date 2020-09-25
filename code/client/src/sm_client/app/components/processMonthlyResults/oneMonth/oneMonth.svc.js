// LINT_TAG E4F9D0829A88254C42E7CECDA92A935DDFC811A3E1B89C9B662FEC1CEFEBA8A5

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

