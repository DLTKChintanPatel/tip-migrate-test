// LINT_TAG FFF6540F8A7A170E246E6A61A773C2BF9D1243536F92B86BB1DF91EF203EAB90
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
