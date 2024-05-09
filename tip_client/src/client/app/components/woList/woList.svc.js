'use strict';
import $log from 'src/client/hiram-logger.js';
import lodash from 'lodash';


class WoListService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    getData(params) {
        console.log("woList svc called");
        return this.dataservice.woListGet(params).then(result => result.data);
    }

    getSerials(params) {
        console.log("getSerials svc called");
        return this.dataservice.getWOSeriels(params).then(result => result.data);
    }
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WoListService(dataService);
    }
}

WoListService.factory.$inject = ['dataService'];
export default WoListService;
