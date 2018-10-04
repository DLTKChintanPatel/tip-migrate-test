// LINT_TAG CD7F8112677221B0887D67D88A9825DBED14255098E89F8CDDA1482905B69885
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