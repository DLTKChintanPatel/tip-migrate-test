'use strict';

class SpecificCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SpecificCriteriaService( dataService );
    }
}

SpecificCriteriaService.factory.$inject = [ 'dataService' ];
export default SpecificCriteriaService;
