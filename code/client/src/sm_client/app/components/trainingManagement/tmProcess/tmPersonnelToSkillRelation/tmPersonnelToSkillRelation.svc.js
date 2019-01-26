// LINT_TAG 1C02F0924A620F7A089ED3D2976FF915477DBDBF75095C8E6DE1F8EB503DD1E1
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
