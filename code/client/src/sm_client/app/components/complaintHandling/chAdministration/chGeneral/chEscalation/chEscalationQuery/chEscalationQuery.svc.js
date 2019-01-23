// LINT_TAG 1CE8BB37B0F89ED29455CAD5CC535FFF7B125D58117D4BF3195C50EECF86997E
'use strict';

class ChEscalationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChTypeList(params) {
        return this.dataService.getChTypes(params).then(result => result.data);
    }

    getChEscalationList(params) {
        return this.dataService.getChEscalationList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ChEscalationQueryService( dataService );
    }
}

ChEscalationQueryService.factory.$inject = [ 'dataService' ];
export default ChEscalationQueryService;