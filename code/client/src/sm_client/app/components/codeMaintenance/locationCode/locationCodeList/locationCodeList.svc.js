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
