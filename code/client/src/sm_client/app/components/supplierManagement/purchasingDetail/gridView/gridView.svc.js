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

GridViewService.factory.$inject = ['dataService', 'purchasingDetail'];
export default GridViewService;
