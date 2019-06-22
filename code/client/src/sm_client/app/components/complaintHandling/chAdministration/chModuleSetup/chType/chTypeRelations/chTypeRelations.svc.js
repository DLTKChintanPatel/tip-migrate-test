// LINT_TAG 23A5860138A87A5F7D1379045F71054A4DE83390AAB78ED0B35B7BD18CDA7C87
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