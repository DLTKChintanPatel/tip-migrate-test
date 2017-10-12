'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class VmrQueryBuildService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new VmrQueryBuildService(dataService);
    }
}

VmrQueryBuildService.factory.$inject = ['dataService', 'viewMonthlyResults'];
export default VmrQueryBuildService;
