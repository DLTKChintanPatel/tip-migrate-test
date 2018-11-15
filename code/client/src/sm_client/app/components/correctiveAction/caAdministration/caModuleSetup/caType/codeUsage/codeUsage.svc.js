// LINT_TAG 5F3E5927FF9FB94B9F290DC98092FAFD02094B90098DD8375322A336D464F1AF
'use strict';

class CodeUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaProcessCodeListForCodeUsage(params) {
        return this.dataService.getCaProcessCodeListForCodeUsage(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CodeUsageService(dataService);
    }
}

CodeUsageService.factory.$inject = ['dataService'];
export default CodeUsageService;