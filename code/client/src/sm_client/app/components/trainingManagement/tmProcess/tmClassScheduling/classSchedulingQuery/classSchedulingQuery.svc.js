// LINT_TAG 24F76CEA0EA4882818D8F2DCCFA55B7A64454B5F25464DE895502CBFBA2922F5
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
