// LINT_TAG 3B6A360FDAB89BAFB183E35A5D97B0E7CBAA5FC2B46F1AD2E4837062C34C5B3F
'use strict';

class locationCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeListService( dataService );
    }
}

locationCodeListService.factory.$inject = [ 'dataService' ];
export default locationCodeListService;
