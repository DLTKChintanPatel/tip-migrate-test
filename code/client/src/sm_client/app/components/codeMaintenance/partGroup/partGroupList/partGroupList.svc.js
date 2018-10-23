// LINT_TAG 2ED19F45B7380FA52ECB0AC79BF380A6547D843AE895D0BEB76C2C56812FD992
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
