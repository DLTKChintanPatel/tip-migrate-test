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

QueryBuildService.factory.$inject = ['dataService', 'viewMonthlyResults'];
export default QueryBuildService;
