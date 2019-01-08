// LINT_TAG 72B6808BFD4C0D1C585E18C538463B2CA957D88BCC2E2029660CB0D5ECC1917C
'use strict';

class tmTrainingMethodFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingMethodFormViewService( dataService );
    }
}

tmTrainingMethodFormViewService.factory.$inject = [ 'dataService' ];
export default tmTrainingMethodFormViewService;
