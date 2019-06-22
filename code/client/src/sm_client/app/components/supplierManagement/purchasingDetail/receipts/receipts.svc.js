'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ReceiptsService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ReceiptsService(dataService);
    }
}

ReceiptsService.factory.$inject = ['dataService', 'purchasingDetail'];
export default ReceiptsService;
