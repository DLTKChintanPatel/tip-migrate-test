// LINT_TAG 4210A5199DC91275884846099B0C2D54C0E7C7A88508E1879E4BE05C73224984
'use strict';

class ProgramCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramCodeService( dataService );
    }
}

ProgramCodeService.factory.$inject = [ 'dataService' ];
export default ProgramCodeService;