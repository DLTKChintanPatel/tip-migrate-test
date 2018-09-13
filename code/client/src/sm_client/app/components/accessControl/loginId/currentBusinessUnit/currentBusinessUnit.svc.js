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
