// LINT_TAG D1A52B06304A787335177CD98A045CD89CE5E80A902398056A8F7052C39FDAB8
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