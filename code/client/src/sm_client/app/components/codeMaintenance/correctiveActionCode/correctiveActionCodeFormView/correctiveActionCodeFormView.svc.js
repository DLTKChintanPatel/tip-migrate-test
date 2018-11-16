// LINT_TAG C06CA65F06885461F9FA0F3CE768D35323BBC6169C0F433D9B55AD8EF87F0528
'use strict';

class correctiveActionCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeFormViewService( dataService );
    }
}

correctiveActionCodeFormViewService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeFormViewService;