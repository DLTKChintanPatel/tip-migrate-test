'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ProcessMonthlyResultsService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessMonthlyResultsService(dataService);
    }

    getProcessMonthlyResultsData(request) {
        return this.dataService.getProcessMonthlyResultsData(request).then(result => result.data);
    }
}

ProcessMonthlyResultsService.factory.$inject = ['dataService'];
export default ProcessMonthlyResultsService;