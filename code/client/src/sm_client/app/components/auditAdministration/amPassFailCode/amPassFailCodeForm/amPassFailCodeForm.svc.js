// LINT_TAG DEF1F518093A5BA96DC8E94D06B220794897B18F0BFFC420B871BE096D50346C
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
