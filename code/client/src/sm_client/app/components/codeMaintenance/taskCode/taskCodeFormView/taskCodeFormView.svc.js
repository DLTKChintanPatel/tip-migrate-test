// LINT_TAG F3653E82525076E095C9C1F596B4ECBCF8D70A2E67475BB63016F9BD089FDF1A
'use strict';

class taskCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeFormViewService( dataService );
    }
}

taskCodeFormViewService.factory.$inject = [ 'dataService' ];
export default taskCodeFormViewService;