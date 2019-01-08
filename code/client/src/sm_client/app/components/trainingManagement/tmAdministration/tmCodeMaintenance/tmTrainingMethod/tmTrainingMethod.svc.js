// LINT_TAG FFA38054302C8C4C410744C17FF5D75F78B1CE81788398278DAF867F746D89CB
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