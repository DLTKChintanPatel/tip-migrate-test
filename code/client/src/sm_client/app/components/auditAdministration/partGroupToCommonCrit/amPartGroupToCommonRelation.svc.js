// LINT_TAG C73FB2C8135CC17F2AE3D50990FEE7A1AFA4A22FEDDCCAF32D351CEE92E90EC7
'use strict';

class PartGroupToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartGroupToCommonRelationService( dataService );
    }
}

PartGroupToCommonRelationService.factory.$inject = [ 'dataService' ];
export default PartGroupToCommonRelationService;
