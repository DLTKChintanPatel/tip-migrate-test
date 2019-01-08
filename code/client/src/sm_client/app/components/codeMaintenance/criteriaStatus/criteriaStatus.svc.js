// LINT_TAG FF8D103ECEC2F24E1F444161AD64F31FFC40D0838DB1D5F866424EBE1E360D5A
'use strict';

class CriteriaStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveCriteriaStatus(params) {
        return this.dataService.updateSaveCriteriaStatus(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CriteriaStatusService( dataService );
    }
}

CriteriaStatusService.factory.$inject = [ 'dataService' ];
export default CriteriaStatusService;