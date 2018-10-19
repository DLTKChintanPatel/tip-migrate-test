// LINT_TAG 7D1C9331A5C86AFCA82D7FD3E5A392E73CAD58928E3AF435C975F5E7A0FD4388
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
