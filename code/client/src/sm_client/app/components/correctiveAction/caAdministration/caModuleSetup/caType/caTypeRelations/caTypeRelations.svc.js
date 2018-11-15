// LINT_TAG 38AA38CAFC33FE13E84EDC6B27FF0F219AF840585B672A308A5B65A8C72172AD
'use strict';

class CaTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaTypeRelationsService(dataService);
    }
}

CaTypeRelationsService.factory.$inject = ['dataService'];
export default CaTypeRelationsService;