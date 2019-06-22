// LINT_TAG D324E500F453B22663AAC604AA43E3447691ACF3DC36718242B91F7FD7B99BCD
'use strict';

class RiClauseService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateClauseCode(params) {
        return this.dataService.deleteOrReactivateClauseCode(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiClauseService( dataService );
    }
}

RiClauseService.factory.$inject = [ 'dataService' ];
export default RiClauseService;