'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class BodytextService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new BodytextService(dataService);
    }
}

BodytextService.factory.$inject = ['dataService', 'supplierCommAdmin'];
export default BodytextService;
