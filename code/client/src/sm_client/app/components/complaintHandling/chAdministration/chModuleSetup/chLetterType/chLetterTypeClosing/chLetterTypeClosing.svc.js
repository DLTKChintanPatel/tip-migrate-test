// LINT_TAG A1BB097B1F93A40B62F2FAD974D791C2440FB8842326016A9D26B3F5E758339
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
