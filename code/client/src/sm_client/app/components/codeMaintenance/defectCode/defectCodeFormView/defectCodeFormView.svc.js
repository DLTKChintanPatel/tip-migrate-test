// LINT_TAG 75925C61545F5A76A26DABE6E1CECE6B01066F4E2F84F60A183B506EFD1F46C9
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
