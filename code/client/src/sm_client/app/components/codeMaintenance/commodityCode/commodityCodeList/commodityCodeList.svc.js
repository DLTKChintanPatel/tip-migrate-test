// LINT_TAG 2CBE75024963FFE1D1299DE4280DAC69CC883E2E99C504BA0010048662FA8A4C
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
