// LINT_TAG C7347DB7A6E24FAE85D87AB6321232207D26672590A91FCCBC1E3CCDABF59185
'use strict';

class TmTrainingMethodService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmTrainingMethodService( dataService );
    }
}

TmTrainingMethodService.factory.$inject = [ 'dataService' ];
export default TmTrainingMethodService;