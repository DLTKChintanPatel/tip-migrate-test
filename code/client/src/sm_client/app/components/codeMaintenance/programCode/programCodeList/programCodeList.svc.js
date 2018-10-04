// LINT_TAG B7823F893A4B31D4EEA30A26E5DE93622CAA6B2762A8DC323448F23D560921C
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;