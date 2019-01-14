// LINT_TAG 31A9E0EB8052A7F202139F989446FD0C852C50FEB10A10C7110805C0CF35EED
'use strict';

class EnvironmentFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EnvironmentFormViewService(dataService);
    }
}

EnvironmentFormViewService.factory.$inject = ['dataService'];
export default EnvironmentFormViewService;
