// LINT_TAG 6B92DB77C1CCFAF84FB4FAB3CDF09E5B1FDA9E20CC403392F129D6F72BA24DDF
'use strict';

class ApqTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateApqType(params) {
        return this.dataService.saveOrUpdateApqType(params).then(result => result.data);
    }

    getApqTypeHistList(params) {
        return this.dataService.getApqTypeHistList(params).then(result => result.data);
    }

    deleteApqType(params) {
        return this.dataService.deleteApqType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqTypeService(dataService);
    }
}

ApqTypeService.factory.$inject = [ 'dataService' ];

export default ApqTypeService;