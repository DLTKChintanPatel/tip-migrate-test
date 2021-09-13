// LINT_TAG 70C7F81029CDE2B5D4DE883B091583DB65912C4DE295988F647F5793AE9420CA
'use strict';

class CmTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmTypeActivationService(dataService);
    }
}

CmTypeActivationService.factory.$inject = [ 'dataService' ];

export default CmTypeActivationService;