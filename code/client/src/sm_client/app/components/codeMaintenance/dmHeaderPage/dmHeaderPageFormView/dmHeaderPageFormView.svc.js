// LINT_TAG 7BCD2B4B77564F1DF33FE8E896B55F6BBC7645FEFAE1D62FDE6F3DCC95381CA6
'use strict';

class dmHeaderPageFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageFormViewService( dataService );
    }
}

dmHeaderPageFormViewService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageFormViewService;
