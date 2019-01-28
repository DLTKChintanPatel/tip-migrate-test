// LINT_TAG F9FB66B0C47AA557D4D623B3553D1D54EB29E407068F2A467710D69EE112E03E
'use strict';

class TmSkillLevelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmSkillLevelService( dataService );
    }
}

TmSkillLevelService.factory.$inject = [ 'dataService' ];
export default TmSkillLevelService;
