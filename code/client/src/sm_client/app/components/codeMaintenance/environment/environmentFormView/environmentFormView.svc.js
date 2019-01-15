// LINT_TAG E0EEC244E8C1FC3198A5126407F1E97D70D87D004063D6D1592FE8707729F5EE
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
