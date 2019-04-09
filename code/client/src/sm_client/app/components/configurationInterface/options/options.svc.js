// LINT_TAG D51D5DD7425B9C47B3A859D40ACA4906E5E2FEFD92B3554584211E65DF720AB3
'use strict';
import $log from 'hlog';

class optionsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new optionsService(dataService);
    }
}

optionsService.factory.$inject = ['dataService'];
export default optionsService;