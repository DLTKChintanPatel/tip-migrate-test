// LINT_TAG 9068B0158DC77B4B23431EB3546A0A7BEFED18A681971A084B97CA4627C6878C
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