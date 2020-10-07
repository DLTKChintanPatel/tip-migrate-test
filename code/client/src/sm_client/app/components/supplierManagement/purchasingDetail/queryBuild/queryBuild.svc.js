// LINT_TAG 3E6EDDCF3AAF7385FEA52E7B771C67410B9D766C4291CC0CB9881ADB18ED8796
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class QueryBuildService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new QueryBuildService(dataService);
    }
}

QueryBuildService.factory.$inject = [ 'dataService', 'purchasingDetail' ];
export default QueryBuildService;
