// LINT_TAG A449C1FC8A7BCADC8472585A533F3A9FEE1E219C567C5E1B6F1DEBD0FAE5EFCA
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