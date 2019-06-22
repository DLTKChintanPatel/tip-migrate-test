'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ByPartNumberService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ByPartNumberService(dataService);
    }
}

ByPartNumberService.factory.$inject = ['dataService', 'viewMonthlyResults'];
export default ByPartNumberService;
