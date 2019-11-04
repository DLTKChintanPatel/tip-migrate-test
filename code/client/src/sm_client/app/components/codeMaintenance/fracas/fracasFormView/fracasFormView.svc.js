'use strict';

class fracasFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new fracasFormViewService( dataService );
    }
}

fracasFormViewService.factory.$inject = [ 'dataService' ];
export default fracasFormViewService;
