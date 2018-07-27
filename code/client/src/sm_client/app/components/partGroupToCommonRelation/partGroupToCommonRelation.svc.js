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
