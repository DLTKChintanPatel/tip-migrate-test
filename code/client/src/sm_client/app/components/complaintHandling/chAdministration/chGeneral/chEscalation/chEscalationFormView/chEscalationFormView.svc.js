// LINT_TAG E642C8E61DB084FFE229D66A87A0F23BB8EE9A017C2338443C87AF380CE13C3D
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
