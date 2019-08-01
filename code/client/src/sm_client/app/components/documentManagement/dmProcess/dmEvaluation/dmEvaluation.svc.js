// LINT_TAG E4CD27DE75D7356A910F9054AEC7D3742C0DF296FAB2B5981543BB6BD4B6CDE1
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
