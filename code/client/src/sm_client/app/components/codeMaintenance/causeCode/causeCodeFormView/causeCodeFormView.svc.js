// LINT_TAG CC6C7ABA6E464DEAFAEA3F9DDF917DBCA10856A19E224B55BD708D9428A62345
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