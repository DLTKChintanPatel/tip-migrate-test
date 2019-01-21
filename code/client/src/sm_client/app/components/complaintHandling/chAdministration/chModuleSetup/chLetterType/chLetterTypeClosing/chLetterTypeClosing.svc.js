// LINT_TAG D7567381B7576C0AF51190D50E1E3DED7D176CA68C0384738A278579A7B936F3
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
