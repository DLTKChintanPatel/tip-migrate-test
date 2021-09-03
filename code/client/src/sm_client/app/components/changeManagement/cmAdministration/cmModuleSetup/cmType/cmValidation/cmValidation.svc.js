// LINT_TAG 2772CC4981C429A2B16A45D8B50697DB2137EFADF357734E0994B2F2AD494804
'use strict';

class CmValidationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmValidationService(dataService);
    }
}

CmValidationService.factory.$inject = [ 'dataService' ];
export default CmValidationService;
