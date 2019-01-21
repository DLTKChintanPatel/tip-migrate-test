// LINT_TAG C8692C417228E3C5428EA841FB0BE6FD47245BA9572C85D7C9CE34E82B1DDDE6
'use strict';

class processCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeFormViewService( dataService );
    }
}

processCodeFormViewService.factory.$inject = [ 'dataService' ];
export default processCodeFormViewService;
