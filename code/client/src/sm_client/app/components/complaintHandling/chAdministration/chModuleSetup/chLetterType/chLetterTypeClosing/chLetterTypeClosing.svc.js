// LINT_TAG 75D9907E57D9C4DACB66862ED96410203C13C31377FDC95500C6D93B89B8EBEE
'use strict';

class ChLetterTypeClosingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ChLetterTypeClosingService( dataService );
    }
}

ChLetterTypeClosingService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeClosingService;
