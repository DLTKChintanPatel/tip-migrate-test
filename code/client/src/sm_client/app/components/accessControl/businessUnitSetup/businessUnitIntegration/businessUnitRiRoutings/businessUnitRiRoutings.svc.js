// LINT_TAG B0B7A695ABD77EADD5BBE1DE3A8956BDC4CF356D3D14C74164837FD33550EBEC
'use strict';

class businessUnitRiRoutingsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitRiRoutingsService( dataService );
    }
}

businessUnitRiRoutingsService.factory.$inject = [ 'dataService' ];
export default businessUnitRiRoutingsService;
