// LINT_TAG 5E72279FBC60B3100B711A10717A794F11CEC13A1AFF4E1AB2713EC5F35397DE
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ShipmentsService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ShipmentsService(dataService);
    }
}

ShipmentsService.factory.$inject = ['dataService', 'purchasingDetail'];
export default ShipmentsService;
