// LINT_TAG DBAD133E185FC66BD854E61A0924B26B56B25EF1427DBE9BCF020B29D6079066
'use strict';

class MotdService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteMotd(params) {
        return this.dataService.deleteMotd(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MotdService(dataService);
    }
}

MotdService.factory.$inject = [ 'dataService' ];

export default MotdService;
