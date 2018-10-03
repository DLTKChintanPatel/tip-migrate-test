// LINT_TAG 8D56F50BD698EAFFCB2A0D9EE62FFDF4009FD21845C0B475309FFF9D6B3E9024
'use strict';

class standardDispositionFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionFormViewService( dataService );
    }
}

standardDispositionFormViewService.factory.$inject = [ 'dataService' ];
export default standardDispositionFormViewService;