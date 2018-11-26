// LINT_TAG B15A7C7307B0F334E1E2E1162E0C0EF36E86B87271B86CB6C2ECE597983CD269
'use strict';

class CodeUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CodeUsageService(dataService);
    }
}

CodeUsageService.factory.$inject = ['dataService'];
export default CodeUsageService;
