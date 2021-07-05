// LINT_TAG 49D29EB2236B87379722CD58631177C6E48EF5BC24D946E392D6AAE67F5DF5FE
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

IntroductionService.factory.$inject = [ 'dataService' ];
export default IntroductionService;
