// LINT_TAG CD4E1084B9EF42E7D12CE93CFC89EC528666F15D7B5D518803F710D5CB7EB682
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
