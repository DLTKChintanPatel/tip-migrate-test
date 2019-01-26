// LINT_TAG FA97B84B15CF88EAA82C9122648F3FA3835AD5BA2609D592B11F8061AC1A0F97
'use strict';

class ChEscalationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    chEscalationUpdate(params) {
        return this.dataService.chEscalationUpdate(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ChEscalationFormViewService( dataService );
    }
}

ChEscalationFormViewService.factory.$inject = [ 'dataService' ];
export default ChEscalationFormViewService;
