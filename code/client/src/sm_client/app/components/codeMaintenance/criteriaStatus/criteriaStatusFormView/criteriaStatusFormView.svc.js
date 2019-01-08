// LINT_TAG E7DB0BB9BB7A9F63D5204BAB6847DA8B846503DBA4D36E7BF88E072A6FCF21CD
'use strict';

class CriteriaStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    updateSaveCriteriaStatus(params) {
        return this.dataService.updateSaveCriteriaStatus(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CriteriaStatusFormViewService( dataService );
    }
}

CriteriaStatusFormViewService.factory.$inject = [ 'dataService' ];
export default CriteriaStatusFormViewService;
