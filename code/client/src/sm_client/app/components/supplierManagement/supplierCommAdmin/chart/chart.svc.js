// LINT_TAG DD2B78F78D6A4932201930711363F08D2F05F47DF4CBD97B673282122EB027E9
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class ChartService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChartService(dataService);
    }
}

ChartService.factory.$inject = [ 'dataService' ];
export default ChartService;
