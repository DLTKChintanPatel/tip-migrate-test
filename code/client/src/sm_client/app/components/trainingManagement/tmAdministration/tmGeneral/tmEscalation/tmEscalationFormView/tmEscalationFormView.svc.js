// LINT_TAG F94AF8E66ECDD32A34C8250FBC848B24B15E1B1D7878D11B77395B7F801A9398
'use strict';

class TmEscalationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateTmEscalation(params) {
        return this.dataService.updateTmEscalation(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new TmEscalationFormViewService( dataService );
    }
}

TmEscalationFormViewService.factory.$inject = [ 'dataService' ];
export default TmEscalationFormViewService;
