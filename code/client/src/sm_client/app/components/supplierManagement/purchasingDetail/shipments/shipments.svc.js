// LINT_TAG C1FB73AE26146416D229DE26D86514562E718D06D45717C2C98EE23B033B5D35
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
