// LINT_TAG 59DF4D69212D9A9E7AB1495A348E58D567D4488E71CD9CA1214E4489521834D0
'use strict';

class TmTrainingTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmTrainingTypeService( dataService );
    }
}

TmTrainingTypeService.factory.$inject = [ 'dataService' ];
export default TmTrainingTypeService;