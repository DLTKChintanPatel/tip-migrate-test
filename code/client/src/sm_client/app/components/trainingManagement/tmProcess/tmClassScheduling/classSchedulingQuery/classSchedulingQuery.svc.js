// LINT_TAG A8016250EF7BB85E681394BE6FD52B1288091963E6784B4E65249BA5CDA469DA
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
