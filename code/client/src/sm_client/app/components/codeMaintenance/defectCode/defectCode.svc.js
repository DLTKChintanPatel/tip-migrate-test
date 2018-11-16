// LINT_TAG 2C68FDE0621E29228867705885432AB321CFD22C873F29906193449A5839088B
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