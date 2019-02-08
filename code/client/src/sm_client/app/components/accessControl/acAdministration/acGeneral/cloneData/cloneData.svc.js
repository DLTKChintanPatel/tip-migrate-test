// LINT_TAG 36039E0464FD3949F85A103DCC96B21E20657E10F5AAAC92687EAFC9662E4E88
'use strict';

class CloneDataService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CloneDataService( dataService );
    }
}

CloneDataService.factory.$inject = [ 'dataService' ];
export default CloneDataService;
