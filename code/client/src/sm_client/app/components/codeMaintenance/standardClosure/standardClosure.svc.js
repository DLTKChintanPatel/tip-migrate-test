// LINT_TAG B0C377BBAAFB9E10F01839BDDF9EA5951333DD6B580EFD4FC7E3F6CE32044BB3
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