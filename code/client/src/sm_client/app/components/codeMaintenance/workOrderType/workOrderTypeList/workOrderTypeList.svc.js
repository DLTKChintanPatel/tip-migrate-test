// LINT_TAG 8F3CDEC2E6EF57D28B90B468011D6AEC38569AE3A407BA2FC9AF456E35A8ED9C
'use strict';

class workOrderTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeListService( dataService );
    }
}

workOrderTypeListService.factory.$inject = [ 'dataService' ];
export default workOrderTypeListService;