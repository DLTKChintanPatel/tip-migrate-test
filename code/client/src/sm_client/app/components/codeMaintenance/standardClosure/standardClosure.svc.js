// LINT_TAG CF4539ABE0C95F4B63A95916C9E4A7A0E13F98BA6231E370E7AB504ADBDFCE24
'use strict';

class StandardClosureService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StandardClosureService( dataService );
    }
}

StandardClosureService.factory.$inject = [ 'dataService' ];
export default StandardClosureService;