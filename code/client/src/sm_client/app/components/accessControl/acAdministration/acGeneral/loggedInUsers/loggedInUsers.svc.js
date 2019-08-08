// LINT_TAG 2C749C9E1187DD7B1159A1BA226E9B621F3E556B8B7FDB66A4CC0EE68B3E4657
'use strict';
// import $log from 'hlog';
// import lodash from 'lodash';

class loggedInUsersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepointcom/writing-angularjs-apps-using-es6/
        return new loggedInUsersService(dataService);
    }
}
loggedInUsersService.factory.$inject = [ 'dataService' ];
export default loggedInUsersService;
