// LINT_TAG 7E869229908D388920640BA11F1EC24704D65335D1B4B736FBBB767C0E26EF08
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
