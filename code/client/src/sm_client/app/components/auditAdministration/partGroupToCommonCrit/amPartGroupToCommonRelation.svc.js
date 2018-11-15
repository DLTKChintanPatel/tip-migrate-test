// LINT_TAG 9898F7F6B4C069374B128B261510848E50F4763368AAFCEFB5042D0DAB1E896B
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
