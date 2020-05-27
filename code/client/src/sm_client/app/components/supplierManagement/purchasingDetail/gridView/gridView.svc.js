// LINT_TAG 3FAA60E7D537D3AFE24FB5A48DF4E3F7871A05D5372132041153EFD4F18EB009
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class GridViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GridViewService(dataService);
    }
}

GridViewService.factory.$inject = [ 'dataService', 'purchasingDetail' ];
export default GridViewService;
