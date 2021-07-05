// LINT_TAG 6BA4F0A1B08A264ECCDD76B2206CA20F4DAC44EFA874C21D1ACE92E1C6CB3FF8
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class LetterListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LetterListService(dataService);
    }
}

LetterListService.factory.$inject = [ 'dataService' ];
export default LetterListService;
