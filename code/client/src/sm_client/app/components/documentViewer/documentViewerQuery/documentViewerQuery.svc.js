'use strict';

class documentViewerQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    retriveDMDocuments(params){
        return this.dataService.retriveDMDocuments(params);
    }

    static factory ( dataService ) {
        return new documentViewerQueryService( dataService );
    }
}

documentViewerQueryService.factory.$inject = [ 'dataService' ];
export default documentViewerQueryService;
