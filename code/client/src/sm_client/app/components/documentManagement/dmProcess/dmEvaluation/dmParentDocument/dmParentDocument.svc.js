// LINT_TAG 6E54DF707F42D2C0D55955F58B29C20BE84E44FC242506D58A81E5466A574F7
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
