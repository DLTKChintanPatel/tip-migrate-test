'use strict';

class RiMasterRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiMasterRelationService( dataService );
    }
}

RiMasterRelationService.factory.$inject = [ 'dataService' ];
export default RiMasterRelationService;
