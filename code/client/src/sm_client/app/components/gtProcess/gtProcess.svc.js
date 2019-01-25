// LINT_TAG 1F604B01E0E0C74473975087201DDBFBC75F0E910CE4D63D0B28B160B28D38EC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessService(dataService);
    }
}

GtProcessService.factory.$inject = ['dataService'];

export default GtProcessService;
