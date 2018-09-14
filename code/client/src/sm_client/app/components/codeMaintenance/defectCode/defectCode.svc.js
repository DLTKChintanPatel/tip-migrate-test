// LINT_TAG B0E78EAB9BDFD12BEE3A72DD195F336236DED231BE5B0A0E27FCBDB80E2543F0
'use strict';

class DefectCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DefectCodeService( dataService );
    }
}

DefectCodeService.factory.$inject = [ 'dataService' ];
export default DefectCodeService;