// LINT_TAG 7C4392F96CE88A946BA079E5BE341BE3CF21F5B495C4CE20D78DE161EC5A73F9
'use strict';
import $log from 'hlog';

class AmPassFailCodeFormService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new AmPassFailCodeFormService(dataService);
    }
}

AmPassFailCodeFormService.factory.$inject = ['dataService'];

export default AmPassFailCodeFormService;
