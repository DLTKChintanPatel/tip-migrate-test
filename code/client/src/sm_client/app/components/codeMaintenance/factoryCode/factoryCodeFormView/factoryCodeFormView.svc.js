// LINT_TAG E4F64D9651D1081729382AD9A9502940414410C9D9A2CD0A2E3EEDE30BC5941F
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
