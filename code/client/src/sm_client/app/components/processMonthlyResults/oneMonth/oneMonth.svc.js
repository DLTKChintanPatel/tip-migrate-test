// LINT_TAG 37CA4184160E37D32267A95EB259C3E105B6C3860F7C4E924060F5467D38F48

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

