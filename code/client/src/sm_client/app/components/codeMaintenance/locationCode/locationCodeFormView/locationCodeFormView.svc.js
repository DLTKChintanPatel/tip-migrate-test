'use strict';

class locationCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeFormViewService( dataService );
    }
}

locationCodeFormViewService.factory.$inject = [ 'dataService' ];
export default locationCodeFormViewService;
