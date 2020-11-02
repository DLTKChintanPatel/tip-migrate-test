// LINT_TAG A3235FA4499C579002D8DF1396A10EA4CB5C3AD9855620BCB6057456078D193F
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
