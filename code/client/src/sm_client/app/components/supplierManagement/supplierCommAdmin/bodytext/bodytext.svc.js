// LINT_TAG 8BD9452D7C8D31D936E046E66D7D43B70F4A82C51A011A8277F2EC302C9759C2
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

BodytextService.factory.$inject = [ 'dataService' ];
export default BodytextService;
