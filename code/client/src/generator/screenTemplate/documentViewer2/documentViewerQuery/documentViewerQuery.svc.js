'use strict';

class documentViewerQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new documentViewerQueryService( dataService );
    }
}

documentViewerQueryService.factory.$inject = [ 'dataService' ];
export default documentViewerQueryService;
