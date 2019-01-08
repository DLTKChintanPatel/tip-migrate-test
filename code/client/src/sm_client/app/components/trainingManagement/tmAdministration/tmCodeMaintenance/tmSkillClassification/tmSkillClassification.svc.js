// LINT_TAG FBCC321CA8FE0A9D2A814ADBF291471DE266C6D88D048B1E74D9E277A721D38E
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