'use strict';

class locationCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeQueryService( dataService );
    }
}

locationCodeQueryService.factory.$inject = [ 'dataService' ];
export default locationCodeQueryService;
