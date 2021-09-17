// LINT_TAG E7DA7491B83602D8461444DA350D2EC8704CDE96D5095FD39DAFFEAE74627533
'use strict';

class CmIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CmIdentificationService( dataService );
    }
}

CmIdentificationService.factory.$inject = [ 'dataService' ];
export default CmIdentificationService;
