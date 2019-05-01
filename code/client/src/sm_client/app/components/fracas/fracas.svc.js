// LINT_TAG D5CCDA0D116C6B32BF13FB5793744AA9E900741B33A9C4A6A34F5DA968AA2C9F
'use strict';
// import $log from 'hlog';
// import lodash from 'lodash';


class fracasService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new fracasService(dataService);
    }
}

fracasService.factory.$inject = ['dataService'];

export default fracasService;
