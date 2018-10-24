// LINT_TAG BC3D426D7ED621F8AA42D33F4E012EFEE707298275366E16C2EFE1B16CEA28C8
'use strict';

class locationCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeFormViewService( dataService );
    }
}

locationCodeFormViewService.factory.$inject = [ 'dataService' ];
export default locationCodeFormViewService;
