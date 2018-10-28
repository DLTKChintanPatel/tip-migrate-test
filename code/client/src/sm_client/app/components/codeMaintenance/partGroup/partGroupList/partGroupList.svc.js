// LINT_TAG F8F2DBED00F9DDB31BF4BC9E7BEA252B5BDD8D6FA4003DD7C6A1FDAF2FAFE801
'use strict';

class partGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupListService( dataService );
    }
}

partGroupListService.factory.$inject = [ 'dataService' ];
export default partGroupListService;
