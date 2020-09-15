// LINT_TAG B5E9C73D2B277D07829565855E4C27A9D06E0697FB931E8BDC125BE2244F65
'use strict';

class ApqTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateApqType(params) {
        return this.dataService.saveOrUpdateApqType(params).then(result => result.data);
    }

    // getApqTypeHistList(params) {
    //     return this.dataService.getApqTypeHistList(params).then(result => result.data);
    // }

    // deleteApqTypeRecord(params) {
    //     return this.dataService.deleteApqTypeRecord(params).then(result => result.data);
    // }

    static factory(dataService) {
        return new ApqTypeService(dataService);
    }
}

ApqTypeService.factory.$inject = [ 'dataService' ];

export default ApqTypeService;