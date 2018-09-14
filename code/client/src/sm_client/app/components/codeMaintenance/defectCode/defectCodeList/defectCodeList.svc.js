// LINT_TAG 2594D6B11D39AA020374958DE9FD29B2D52DCFA00DFE9DF82D2D30C4E6B1C456
'use strict';

class defectCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeListService( dataService );
    }
}

defectCodeListService.factory.$inject = [ 'dataService' ];
export default defectCodeListService;