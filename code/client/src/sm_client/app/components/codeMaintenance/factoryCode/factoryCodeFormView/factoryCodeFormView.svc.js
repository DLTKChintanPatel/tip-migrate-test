// LINT_TAG 9A371A03DE6642EFFBFDE78E3D39E2B26EA07D9AD823BA2930686D33336A8B25
'use strict';

class factoryCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeFormViewService( dataService );
    }
}

factoryCodeFormViewService.factory.$inject = [ 'dataService' ];
export default factoryCodeFormViewService;
