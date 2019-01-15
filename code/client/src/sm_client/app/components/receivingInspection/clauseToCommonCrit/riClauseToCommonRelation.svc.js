// LINT_TAG 5D11E5ED2274932FCD81BA1317DFFD2F375DCE7D0582B20B138D8CD79B7DE580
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
