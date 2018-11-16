// LINT_TAG 7756705D10391F393F262B7EBDDF393060417ECD276FAD427447D7860E1508C3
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
