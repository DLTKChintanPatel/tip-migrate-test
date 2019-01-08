// LINT_TAG 2276EAF6A507C0C62791DAC0F4F8B7CA7B8BECB7C308AFC170E4B7EC5FDE0EF
'use strict';

class RiCriteriaStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiCriteriaStatusFormViewService( dataService );
    }
}

RiCriteriaStatusFormViewService.factory.$inject = [ 'dataService' ];
export default RiCriteriaStatusFormViewService;
