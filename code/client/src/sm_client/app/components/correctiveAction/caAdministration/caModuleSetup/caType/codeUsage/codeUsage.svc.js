// LINT_TAG A56A1C05BCC654973E18A0C80B79AFAD7F8BDEE66DFA91AF66364957753B49FB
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