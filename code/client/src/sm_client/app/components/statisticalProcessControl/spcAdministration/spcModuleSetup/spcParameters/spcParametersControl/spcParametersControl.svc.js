// LINT_TAG 1651E1BBEDFE8C96302D995B461C352FD55186754540421A7CABA572B7799DE3
'use strict';

class SpcParametersControlService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SpcParametersControlService(dataService);
    }
}

SpcParametersControlService.factory.$inject = ['dataService'];
export default SpcParametersControlService;
