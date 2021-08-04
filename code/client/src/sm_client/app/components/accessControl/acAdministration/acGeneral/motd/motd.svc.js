// LINT_TAG E0607F6F609C2572CDC484D8B5DDC01572271C4EC30FD2C48081A3EF2493E5A8
'use strict';

class MotdService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteMotd(params) {
        return this.dataService.deleteMotd(params).then(result => result.data);
    }

    getToolTypeToStockRoom(request) {
        return this.dataService.getToolTypeToStockRoom(request).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MotdService(dataService);
    }
}

MotdService.factory.$inject = [ 'dataService' ];

export default MotdService;
