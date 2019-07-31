// LINT_TAG 9325CC7A0FDF1C2194464E5011C95546218681793617D40DF6544640DF692212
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
}

DmEvaluationService.factory.$inject = [ 'dataService' ];
export default DmEvaluationService;
