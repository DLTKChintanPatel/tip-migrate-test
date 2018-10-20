// LINT_TAG 84001A7C117AE84A63C54ECCE5D67A437A627D15E135C1606729B8EF43D2B2D9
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
