'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ByCommodityCodeService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ByCommodityCodeService(dataService);
    }
}

ByCommodityCodeService.factory.$inject = ['dataService', 'viewMonthlyResults'];
export default ByCommodityCodeService;
