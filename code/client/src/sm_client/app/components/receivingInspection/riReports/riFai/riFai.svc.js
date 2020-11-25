// LINT_TAG 8BFCDEA6A9AF319521C4C3CE21990D38A8C46CA69D0956C4FCDAC66D86F6475F
'use strict';

class RIFaiService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RIFaiService(dataService);
    }
}

RIFaiService.factory.$inject = [ 'dataService' ];
export default RIFaiService;