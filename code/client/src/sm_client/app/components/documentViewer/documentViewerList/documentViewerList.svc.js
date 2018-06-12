'use strict';

class documentViewerListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new documentViewerListService( dataService );
    }
}

documentViewerListService.factory.$inject = [ 'dataService' ];
export default documentViewerListService;
