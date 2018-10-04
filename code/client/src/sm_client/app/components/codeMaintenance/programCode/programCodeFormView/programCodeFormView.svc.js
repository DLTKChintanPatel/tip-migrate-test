// LINT_TAG 72B64249008912E1D5D6FE4AD8C1B42D658826AF5FD24E7F5CB0A17E2005E7AB
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;
