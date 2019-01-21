// LINT_TAG 6BE9316C0929DB9D9BBA73425DA5CFCDE01C5897AFAB8765EE9DCC8C8DDDDF41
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
