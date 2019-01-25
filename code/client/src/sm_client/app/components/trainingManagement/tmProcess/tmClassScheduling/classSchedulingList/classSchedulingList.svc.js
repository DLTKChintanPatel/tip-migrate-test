// LINT_TAG C4CEC8986CC8872AB25001212037FB76E58FA933F098331D97B45696F93EEE91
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
