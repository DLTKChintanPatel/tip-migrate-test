// LINT_TAG F6968EA95E2DCEB9B6CAC8E845FCDE5E6A0B10B4B1B0896E5EF6AD76A448CD49
'use strict';

class defectLocationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationListService( dataService );
    }
}

defectLocationListService.factory.$inject = [ 'dataService' ];
export default defectLocationListService;