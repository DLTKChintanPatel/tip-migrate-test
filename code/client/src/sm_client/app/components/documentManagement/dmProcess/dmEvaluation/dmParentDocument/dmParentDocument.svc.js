// LINT_TAG 2E0A32743AE6355963AC1543CF92639F82B885934D21AE2D2D9119D90DE2F269
'use strict';

class dmParentDocumentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    retriveDMDocuments(params){
        return this.dataService.retriveDMDocuments(params);
    }
    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new dmParentDocumentService( dataService );
    }
}

dmParentDocumentService.factory.$inject = [ 'dataService' ];
export default dmParentDocumentService;
