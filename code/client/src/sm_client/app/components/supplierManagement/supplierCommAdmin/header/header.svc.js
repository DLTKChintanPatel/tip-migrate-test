// LINT_TAG 35E4D693755F9C30984321DC56A33F3BC44701D419DB2EA7FE4A36C8D49DB51
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class HeaderService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new HeaderService(dataService);
    }
}

HeaderService.factory.$inject = [ 'dataService' ];
export default HeaderService;
