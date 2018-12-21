// LINT_TAG F918A34146F3D55B2CF0A85CCE204E77F2BB2E133383B08D19A1FEFE507FF7E1
'use strict';

class FederalSupplyCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FederalSupplyCodeService( dataService );
        }
    
}

FederalSupplyCodeService.factory.$inject = [ 'dataService' ];
export default FederalSupplyCodeService;
