// LINT_TAG E98D950FE2EF64111B5387D437E4A6379A31565E4CC6833E18C5F9A77F092072
'use strict';

class locationCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeListService( dataService );
    }
}

locationCodeListService.factory.$inject = [ 'dataService' ];
export default locationCodeListService;
