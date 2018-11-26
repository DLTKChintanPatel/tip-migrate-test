// LINT_TAG 9F1428AAE180CF25040032FD903A5ABF2E3B68EEED29BF32301D712AB36CC2A0
'use strict';

class intervalTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new intervalTypeFormViewService( dataService );
    }
}

intervalTypeFormViewService.factory.$inject = [ 'dataService' ];
export default intervalTypeFormViewService;
