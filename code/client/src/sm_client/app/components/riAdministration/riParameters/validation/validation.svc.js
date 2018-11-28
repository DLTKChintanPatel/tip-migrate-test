// LINT_TAG 178ACA291DF1154A93899D9A41F9F9DD4F47337E2A7FD957197F29CB23B47AE5
'use strict';

class ValidationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ValidationService(dataService);
    }
}

ValidationService.factory.$inject = ['dataService'];
export default ValidationService;
