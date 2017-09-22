'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class HeaderService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new HeaderService(dataService);
    }
}

HeaderService.factory.$inject = ['dataService', 'supplierCommAdmin'];
export default HeaderService;
