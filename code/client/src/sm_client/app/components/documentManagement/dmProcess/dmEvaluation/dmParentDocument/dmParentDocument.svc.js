// LINT_TAG FA67B7BE9511366DBC58D7E95951B5B32A8C5F1B8892CF6CA36991CDCAD091AC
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

    getSavedCustomElementDataForAm ( request ) {
        return this.dataService.getSavedCustomElementDataForAm( request ).then( result => result.data );
    }

    saveCustomElementDataForAm ( request ) {
        return this.dataService.saveCustomElementDataForAm( request ).then( result => result.data );
    }
    
    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }
    
    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new dmParentDocumentService( dataService );
    }
}

dmParentDocumentService.factory.$inject = [ 'dataService' ];
export default dmParentDocumentService;
