// LINT_TAG 921580C2647AFF74C9275708BEEC6B49EC459A319F8C4DC23019C60FD1EBB35A
'use strict';

class currentBusinessUnitService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new currentBusinessUnitService( dataService );
    }
}

currentBusinessUnitService.factory.$inject = [ 'dataService' ];
export default currentBusinessUnitService;
