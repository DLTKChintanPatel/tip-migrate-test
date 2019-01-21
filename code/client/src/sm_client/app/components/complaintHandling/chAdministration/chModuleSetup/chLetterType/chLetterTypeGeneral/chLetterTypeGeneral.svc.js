// LINT_TAG AAFC59EA61AFABA497C73876EB228B8B205C5762C3E50A1614363FB17010A7C3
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
