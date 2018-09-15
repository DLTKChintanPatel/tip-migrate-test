// LINT_TAG 91DBC43C0C3DFE54809E587437C1C2F4C4CEF8A9869324F8C68913176B189AFA
'use strict';

class causeCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeFormViewService( dataService );
    }
}

causeCodeFormViewService.factory.$inject = [ 'dataService' ];
export default causeCodeFormViewService;