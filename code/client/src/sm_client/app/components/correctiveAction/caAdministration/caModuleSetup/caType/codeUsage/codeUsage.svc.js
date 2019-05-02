// LINT_TAG 16EF5F3D6CA56FB6AB7D442191099349208674B05780AE87325E3CEC1321024C
'use strict';

class CodeUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getCaProcessCodeListForCodeUsage(params) {
    //     return this.dataService.getCaProcessCodeListForCodeUsage(params).then(result => result.data);
    // }

    static factory(dataService) {
        return new CodeUsageService(dataService);
    }
}

CodeUsageService.factory.$inject = ['dataService'];
export default CodeUsageService;