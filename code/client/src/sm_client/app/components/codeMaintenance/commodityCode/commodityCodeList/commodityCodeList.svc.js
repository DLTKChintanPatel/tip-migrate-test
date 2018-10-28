// LINT_TAG 1E4D469436B122A995FACE53C250D7152A5D715DBD25EDE89BECE1B70C14F8FD
'use strict';

class commodityCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeListService( dataService );
    }
}

commodityCodeListService.factory.$inject = [ 'dataService' ];
export default commodityCodeListService;
