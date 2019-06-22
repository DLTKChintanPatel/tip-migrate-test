'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class IntroductionService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IntroductionService(dataService);
    }
}

IntroductionService.factory.$inject = ['dataService', 'supplierCommAdmin'];
export default IntroductionService;
