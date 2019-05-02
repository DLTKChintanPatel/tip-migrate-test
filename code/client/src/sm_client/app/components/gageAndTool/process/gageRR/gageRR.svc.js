// LINT_TAG ECD6C74DAA1199FE74DBA2584C365A0A05D88A1B6434662E5D88FBE85BF44841
'use strict';

class GageRRService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GageRRService( dataService );
    }
}

GageRRService.factory.$inject = [ 'dataService' ];
export default GageRRService;
