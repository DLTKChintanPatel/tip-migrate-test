// LINT_TAG 78508A6F04D633ACCABE587F2B3A1B358B0C16670AAD8198B8AD388CC7BF4357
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
