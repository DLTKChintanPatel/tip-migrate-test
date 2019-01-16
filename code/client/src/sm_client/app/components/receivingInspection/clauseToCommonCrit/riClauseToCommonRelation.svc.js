// LINT_TAG 6F07FA2ECD57416B742913CAB5B82A7A09ABA1439ED48BDD3A9DF80DE57FFA18
'use strict';

class ClauseToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ClauseToCommonRelationService( dataService );
    }
}

ClauseToCommonRelationService.factory.$inject = [ 'dataService' ];
export default ClauseToCommonRelationService;
