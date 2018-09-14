// LINT_TAG 352287CC614D184B2FAF40EFE0C0D4361D41E35ECCD791FDAD3548F45E22BE43
'use strict';

class defectCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeFormViewService( dataService );
    }
}

defectCodeFormViewService.factory.$inject = [ 'dataService' ];
export default defectCodeFormViewService;
