// LINT_TAG FAD510230FA3844DCD9DBE0425BD2B27395106C81B70A733B7DDE5DC32119AFD
'use strict';

class defectCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeQueryService( dataService );
    }
}

defectCodeQueryService.factory.$inject = [ 'dataService' ];
export default defectCodeQueryService;