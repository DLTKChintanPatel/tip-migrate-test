// LINT_TAG 48A930CEEDD2422C821E6929D3EC869E2EA1DB1D62083134194406FE058A5A07
'use strict';

class TmEscalationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTmEscalationList(params) {
        return this.dataService.getTmEscalationList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new TmEscalationQueryService( dataService );
    }
}

TmEscalationQueryService.factory.$inject = [ 'dataService' ];
export default TmEscalationQueryService;