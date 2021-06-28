// LINT_TAG AC67D4C473180C47F1CE8750CB2FD76735A546B450C62050B2CB367D5D4551BA
'use strict';

class CharManagementFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CharManagementFormViewService( dataService );
    }
}

CharManagementFormViewService.factory.$inject = [ 'dataService' ];

export default CharManagementFormViewService;