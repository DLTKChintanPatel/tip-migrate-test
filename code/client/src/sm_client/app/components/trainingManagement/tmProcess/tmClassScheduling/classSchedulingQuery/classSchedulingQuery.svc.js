// LINT_TAG C6F8054DDBE48FC948979FD0EB4FC21344BD9D13FB2EE4580988FCAF1A313D8B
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
