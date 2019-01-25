// LINT_TAG 4E0A675990A5472CF5E844B659C33A12D5B7EF04249FAF43015B14A30FB15BA9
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