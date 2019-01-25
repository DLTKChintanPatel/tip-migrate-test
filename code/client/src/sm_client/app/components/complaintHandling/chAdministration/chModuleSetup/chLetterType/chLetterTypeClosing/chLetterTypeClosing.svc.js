// LINT_TAG 5DAC0FE22481F834F870E9F01B8FE38AEF5757309676CB54FB31292483201EF4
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
