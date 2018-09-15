// LINT_TAG 552A4C6076223AC0A69E31D011285E58BE4D5F54E9C4AC2A5A0A3B9206DB7B1F
'use strict';

class defectCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeListService( dataService );
    }
}

defectCodeListService.factory.$inject = [ 'dataService' ];
export default defectCodeListService;