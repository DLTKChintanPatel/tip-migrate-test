// LINT_TAG C3EB06762B6F4C8FC61B6F620A59F7BED9093E3672389DD72472C75266875075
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
