// LINT_TAG 450F27811DA41249E7F56EE41898F2AB00C23200CA4A5E5518D72B33F993193C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessService(dataService);
    }
}

GtProcessService.factory.$inject = ['dataService'];

export default GtProcessService;
