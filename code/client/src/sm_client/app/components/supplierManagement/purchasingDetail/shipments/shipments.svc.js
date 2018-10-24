// LINT_TAG 7EA17AE30B6B96634D8C9F159856C05585DB8CE0CDE6B9B6D238806798969696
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
