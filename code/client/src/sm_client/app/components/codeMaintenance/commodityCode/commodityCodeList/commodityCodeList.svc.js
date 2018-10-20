// LINT_TAG 2B9DFB181BB3BC2703FE843EB7A00CA76273DAF80EF19FCE443E3BFFEF6140EF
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
