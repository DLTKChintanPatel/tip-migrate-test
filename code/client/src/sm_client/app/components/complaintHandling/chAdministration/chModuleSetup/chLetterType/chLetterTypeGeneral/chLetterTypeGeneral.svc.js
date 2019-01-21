// LINT_TAG 905D099BDC062B589004B9EB99BE962F4241B9022CDD7E66C6908D0DE90648DB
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
