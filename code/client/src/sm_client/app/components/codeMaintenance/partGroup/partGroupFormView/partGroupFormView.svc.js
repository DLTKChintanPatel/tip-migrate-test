// LINT_TAG 5AA55B18D73AF80D75B1CBA93C4949540DA9815FCD0238A278CD50EAD33972B2
'use strict';

class partGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupFormViewService( dataService );
    }
}

partGroupFormViewService.factory.$inject = [ 'dataService' ];
export default partGroupFormViewService;
