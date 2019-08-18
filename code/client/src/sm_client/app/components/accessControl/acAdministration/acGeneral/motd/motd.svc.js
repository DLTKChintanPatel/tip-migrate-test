// LINT_TAG FC32449886D3A3158FD3497182436E84E7022364DAF25392BA6F7487DCF1CE86
'use strict';

class MotdService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MotdService(dataService);
    }
}

MotdService.factory.$inject = [ 'dataService' ];

export default MotdService;
