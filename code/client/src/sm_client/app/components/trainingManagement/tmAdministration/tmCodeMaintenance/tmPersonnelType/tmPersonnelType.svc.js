// LINT_TAG 6A4F2383FF13A648EA950D1C1F21DB5A2D3C332AACC87990C7117084576D9099
'use strict';

class TmPersonnelTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmPersonnelTypeService( dataService );
    }
}

TmPersonnelTypeService.factory.$inject = [ 'dataService' ];
export default TmPersonnelTypeService;