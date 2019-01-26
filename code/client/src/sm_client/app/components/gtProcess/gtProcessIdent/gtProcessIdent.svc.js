// LINT_TAG 9EB05EADFE8B3B2A481BA0586B6B3AA1CCDF4110A1A67752E96449BC5A17F37E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessIdentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessIdentService(dataService);
    }
}

GtProcessIdentService.factory.$inject = ['dataService'];

export default GtProcessIdentService;
