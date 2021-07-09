// LINT_TAG EAD5CA7FDF7D89AF07226F10C6FEF82229B64C16DBEC01006F91F34B650298A4
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class ClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ClosingService(dataService);
    }
}

ClosingService.factory.$inject = [ 'dataService' ];
export default ClosingService;
