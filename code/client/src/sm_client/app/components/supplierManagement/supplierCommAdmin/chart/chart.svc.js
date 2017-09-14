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

ChartService.factory.$inject = ['dataService', 'supplierCommAdmin'];
export default ChartService;
