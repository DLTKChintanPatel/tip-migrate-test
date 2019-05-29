// LINT_TAG 812F5E6587F9F1170FB59070B5050334351D14876636F0BEC5466A58D5735D0D
'use strict';

class DmEvaluationService {
    constructor(dataService) {
        this.dataService = dataService;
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