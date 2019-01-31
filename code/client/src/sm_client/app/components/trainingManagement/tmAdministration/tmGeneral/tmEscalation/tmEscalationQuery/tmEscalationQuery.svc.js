// LINT_TAG 70E45C433A79A1F0ADA29356C34BB727D1FB4960C88FC8D7FD5240C60970CB58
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