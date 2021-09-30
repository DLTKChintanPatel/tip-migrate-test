// LINT_TAG EAE14EDEA61F1FB0B4FB925D64527D6D7A2A6E7B3F2C512CBC1AC875B3AE3050
'use strict';

class CmTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmTypeRelationsService(dataService);
    }
}

CmTypeRelationsService.factory.$inject = [ 'dataService' ];
export default CmTypeRelationsService;