// LINT_TAG DAD2C6B1A2A3A2F1ADA3EE39824F14D7AEB2263BC9DD41F3F6DA30940F66A854
'use strict';

class DmEvaluationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSavedCustomElementDataForDM ( request ) {
        return this.dataService.getSavedCustomElementDataForDM( request ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    static factory(dataService) {
        return new DmEvaluationService(dataService);
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }
}

DmEvaluationService.factory.$inject = [ 'dataService' ];
export default DmEvaluationService;
