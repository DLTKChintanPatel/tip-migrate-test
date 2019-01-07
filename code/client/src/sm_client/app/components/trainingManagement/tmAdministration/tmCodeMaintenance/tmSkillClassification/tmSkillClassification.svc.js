// LINT_TAG 7931182EA3A8234373CFF73E5E04291A55BA2EE64C75193AB480ED310A9AC827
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