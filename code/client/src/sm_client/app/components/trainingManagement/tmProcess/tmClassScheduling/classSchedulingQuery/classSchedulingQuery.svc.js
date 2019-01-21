// LINT_TAG 12332A233666F262F1DDDC4F08BEA1137295F63E52C172EE5BD29DE01438FC76
'use strict';

class classSchedulingQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new classSchedulingQueryService( dataService );
    }
}

classSchedulingQueryService.factory.$inject = [ 'dataService' ];
export default classSchedulingQueryService;
