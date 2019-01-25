// LINT_TAG 136292998209016AE687012D73A9FA4BD43BFCAAE3A98C11C594F5691ADCD867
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
