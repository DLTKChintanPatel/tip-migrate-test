// LINT_TAG 6E4AF93A570E2FEB310B0D0AFBF1F46011B466B2E8B5F020DFC6AE5FE0C4BDAD
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessPmResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessPmResultService(dataService);
    }
}

GtProcessPmResultService.factory.$inject = ['dataService'];

export default GtProcessPmResultService;
