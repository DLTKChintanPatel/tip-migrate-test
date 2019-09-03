// LINT_TAG 332A1E009BD4AEDEF88895A07A91C05324C5F04FF1AB85F3EA5270BD20AE9C2D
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
