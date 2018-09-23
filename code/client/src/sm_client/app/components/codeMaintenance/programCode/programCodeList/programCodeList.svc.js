// LINT_TAG 411F6DBCDF698232E850413B357DA403C9B3F23167500607B94F7C0C7D8AE96F
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;