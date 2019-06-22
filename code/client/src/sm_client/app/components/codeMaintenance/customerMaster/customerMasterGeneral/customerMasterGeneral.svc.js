// LINT_TAG 9D2184592F6EAC004CECE44B75E81498D6EB36F4D1106DB1280FE9C0F4ADC4FA
'use strict';

class customerMasterGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterGeneralService( dataService );
    }
}

customerMasterGeneralService.factory.$inject = [ 'dataService' ];
export default customerMasterGeneralService;
