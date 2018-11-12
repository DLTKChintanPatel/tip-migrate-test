// LINT_TAG BF00A293688EC4656C48DBDD271B987DB78EB7342110A1E989DA3C31AC331C39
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