// LINT_TAG D331F5605777F90776B44173FC821026E979E18F1B4E55D11D7BB22ED9D0C645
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