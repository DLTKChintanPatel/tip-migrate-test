// LINT_TAG D51329C4AE184A5F00E6ED01F48B90814E660F7CBAD9ACF24F2CBDFDEB7F66AD
'use strict';

class dispositionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeListService( dataService );
    }
}

dispositionCodeListService.factory.$inject = [ 'dataService' ];
export default dispositionCodeListService;