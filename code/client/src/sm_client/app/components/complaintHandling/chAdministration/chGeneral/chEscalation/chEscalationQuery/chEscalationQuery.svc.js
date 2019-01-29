// LINT_TAG D1D5398A05C0A30E27F9379BC2E0ACCB63CECEE0AB72C5FF8FFA25D75529E92B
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