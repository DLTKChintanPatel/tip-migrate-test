// LINT_TAG 186CA8EDD152DA82331B10B8E177C81D2F7B1A75D2D6850423C6EA29357D9E2A

'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class PoLineService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PoLineService(dataService);
    }
}

PoLineService.factory.$inject = ['dataService', 'purchasingDetail'];
export default PoLineService;
