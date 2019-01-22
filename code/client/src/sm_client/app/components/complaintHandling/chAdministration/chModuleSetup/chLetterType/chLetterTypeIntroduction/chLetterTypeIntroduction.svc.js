// LINT_TAG AC5365D9BB26FDF795D406709AD07A82A6C333A6ACFC77F4B229CC2D6D25BCCB
'use strict';

class ChLetterTypeIntroductionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ChLetterTypeIntroductionService( dataService );
    }
}

ChLetterTypeIntroductionService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeIntroductionService;
