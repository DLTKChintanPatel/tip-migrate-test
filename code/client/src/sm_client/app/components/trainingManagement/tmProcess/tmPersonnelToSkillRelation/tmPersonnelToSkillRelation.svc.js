// LINT_TAG 97CF7F136CACF529E3BFED6A2F6EE63B731C761F55A75FAD1EA655CE061A3837
'use strict';

class TmPersonalToSkillRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmPersonalToSkillRelationService( dataService );
    }
}

TmPersonalToSkillRelationService.factory.$inject = [ 'dataService' ];
export default TmPersonalToSkillRelationService;
