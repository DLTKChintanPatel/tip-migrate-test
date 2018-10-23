// LINT_TAG A78C6DFFF26DD77A4A5D66B7380F7FD411BC8B4410DE59586A4B11961E8D5E48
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
