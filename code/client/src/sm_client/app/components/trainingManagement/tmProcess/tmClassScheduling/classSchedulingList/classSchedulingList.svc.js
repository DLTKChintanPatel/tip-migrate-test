// LINT_TAG 95E3B7A7C18AC24899C9B34307E6E22DFBABA3B29128165BE8B77F94A2AA93FF
'use strict';

class classSchedulingListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new classSchedulingListService( dataService );
    }
}

classSchedulingListService.factory.$inject = [ 'dataService' ];
export default classSchedulingListService;
