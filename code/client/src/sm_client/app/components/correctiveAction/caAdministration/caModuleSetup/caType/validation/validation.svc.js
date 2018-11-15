// LINT_TAG 9D45444F63F7A660D19B5D5DC46B58F5F421A71779B7BF71F2FD6A616CC5340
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
