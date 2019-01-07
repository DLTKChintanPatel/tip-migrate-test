// LINT_TAG EB6210BED8EFD6FAD07C2C3FD1495DAFDC6F2A85424ADACDE9FFC42605471CD1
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