'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class DataManagerService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataManagerService(dataService);
    }
}

DataManagerService.factory.$inject = ['dataService'];
export default DataManagerService;
