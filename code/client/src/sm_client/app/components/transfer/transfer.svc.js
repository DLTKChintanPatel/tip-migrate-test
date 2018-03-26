'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class TransferService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TransferService(dataService);
    }
}

TransferService.factory.$inject = ['dataService'];
export default TransferService;
