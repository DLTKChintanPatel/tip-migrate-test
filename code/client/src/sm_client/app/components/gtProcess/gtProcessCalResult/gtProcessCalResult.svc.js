// LINT_TAG 79ADACB97C19639350BBE432E10F755D7398F0E2C8B04E411D98D56EAA98DF1E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessCalResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessCalResultService(dataService);
    }
}

GtProcessCalResultService.factory.$inject = ['dataService'];

export default GtProcessCalResultService;
