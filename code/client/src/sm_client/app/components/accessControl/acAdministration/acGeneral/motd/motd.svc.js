// LINT_TAG C792D3B827F39FE3BF817E40736FC9E15331A953F559A4346CA56180687505E5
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
