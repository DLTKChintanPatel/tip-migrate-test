// LINT_TAG 67313BC8781D7A83C15DB5DE255832D847796BAF1678BA2268B7AF334E74E50D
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
