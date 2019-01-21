// LINT_TAG 7D0E29E1696FD9C9416F5017D62197D55F63C3F0B36831354153F77C06661530
'use strict';

class ChLetterTypeGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ChLetterTypeGeneralService( dataService );
    }
}

ChLetterTypeGeneralService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeGeneralService;
