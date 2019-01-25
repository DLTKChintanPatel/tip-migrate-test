// LINT_TAG 8EADD738854AE36726CCA6AFB9863EFE28B5E24C3608D8A85986AB4E54607483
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
