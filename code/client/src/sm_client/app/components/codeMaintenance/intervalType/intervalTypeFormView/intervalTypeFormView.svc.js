// LINT_TAG 41702B4ABAFEBA6D868316117509E17327A13E7D97C1C52DE7F2DE6B59DD473B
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
