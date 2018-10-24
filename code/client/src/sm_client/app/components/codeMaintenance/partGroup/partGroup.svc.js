// LINT_TAG AD1D12B3F164CB80F724AEA9C8EF7C47456ECD36DAC02EE8EE879586EDBCCABE
'use strict';

class PartGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartGroupService( dataService );
    }
}

PartGroupService.factory.$inject = [ 'dataService' ];
export default PartGroupService;
