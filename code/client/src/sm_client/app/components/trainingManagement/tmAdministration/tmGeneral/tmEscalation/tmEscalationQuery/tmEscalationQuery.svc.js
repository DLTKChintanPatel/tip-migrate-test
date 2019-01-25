// LINT_TAG A86E6CA836979202F4A9C7CFA04A3CFF8890FE0E009A1C3253912F45A00ECDAA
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