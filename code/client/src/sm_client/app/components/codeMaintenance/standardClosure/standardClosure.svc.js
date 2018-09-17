// LINT_TAG 21A39BFE42A97047E60C0CE2A404051DD3F1AE5531963DB694F616C7DE6D6222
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