// LINT_TAG FC32449886D3A3158FD3497182436E84E7022364DAF25392BA6F7487DCF1CE86
'use strict';
// import $log from 'hlog';
// import lodash from 'lodash';

class motdService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new motdService(dataService);
    }
}

motdService.factory.$inject = [ 'dataService' ];

export default motdService;
