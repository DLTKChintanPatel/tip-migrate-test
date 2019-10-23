// LINT_TAG CB78A3F2DC6255211F1F8EFAE5F23B2D67A642BFBC24D7D944C1CAFB9A08F3EF
'use strict';

class CaReportsToNcRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaReportsToNcRelationService(dataService);
    }
}

CaReportsToNcRelationService.factory.$inject = [ 'dataService' ];
export default CaReportsToNcRelationService;