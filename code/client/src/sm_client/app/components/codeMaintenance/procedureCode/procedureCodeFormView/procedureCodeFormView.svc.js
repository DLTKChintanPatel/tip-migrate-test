// LINT_TAG 2AB6DB7632719D967929F7CA67AB57EDD2AD7B1442C0754C118F506BEA9FE55
'use strict';

class procedureCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new procedureCodeFormViewService( dataService );
    }
}

procedureCodeFormViewService.factory.$inject = [ 'dataService' ];
export default procedureCodeFormViewService;
