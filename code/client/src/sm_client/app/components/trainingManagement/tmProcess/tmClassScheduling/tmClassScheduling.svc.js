// LINT_TAG 30731A00F075B5FED596D0B97944803B530E8836B9BB332C698EDF75FC22203E
'use strict';

class TmClassSchedulingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmClassSchedulingService( dataService );
    }
}

TmClassSchedulingService.factory.$inject = [ 'dataService' ];
export default TmClassSchedulingService;
