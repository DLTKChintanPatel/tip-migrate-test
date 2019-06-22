// LINT_TAG EA25AC660846D9A3029D73E49997D941B5651B6EB1A26C1FB2257E58A9AE08F6
'use strict';

class TmSkillClassificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmSkillClassificationService( dataService );
    }
}

TmSkillClassificationService.factory.$inject = [ 'dataService' ];
export default TmSkillClassificationService;