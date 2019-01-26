// LINT_TAG BE2152D15D98254ECCD102397DF668BF4DA0B73420F26D484490151FF52ECACD
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessCalResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessCalResultService(dataService);
    }
}

GtProcessCalResultService.factory.$inject = ['dataService'];

export default GtProcessCalResultService;
