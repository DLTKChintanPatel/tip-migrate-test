// LINT_TAG 590AD0319B6E5EBFAA96CD5BFB9DA0E708C658150C0B2223994A8F72274FE41F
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
