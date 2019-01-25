// LINT_TAG 4A58DA4350819A7E66B4153557BB1A8D6E8111ABFF14F768B923FEA25377099B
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
