// LINT_TAG 8C345846CC04BBB45FA0BA35643D4F98D62A05002396B4538D983A1B45C49CD1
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