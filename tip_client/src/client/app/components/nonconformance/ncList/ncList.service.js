'use strict';
import $log from '../../../../hiram-logger.js';
import lodash from 'lodash';


class NcListService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    getData() {
        return this.dataservice.nonconformanceListGet().then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcListService(dataService);
    }
}

NcListService.factory.$inject = ['dataService'];
export default NcListService;
