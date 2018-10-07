// LINT_TAG E99BA028D93DBB22BF84E777A8E880D4865A89AEF879CA65D2EECE1430B7A10A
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