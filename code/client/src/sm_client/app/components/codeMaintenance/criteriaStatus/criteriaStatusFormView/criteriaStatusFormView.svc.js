// LINT_TAG C9BA2BD235763E1A8938DF565F14977894CCCC68D0EEFC1201EFFD063DB42B5A
'use strict';

class CriteriaStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    updateSaveCriteriaStatus(params) {
        return this.dataService.updateSaveCriteriaStatus(params).then(result => result.data);
    }

    getCriteriaStatusHist(params) {
        return this.dataService.getCriteriaStatusHist(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CriteriaStatusFormViewService( dataService );
    }
}

CriteriaStatusFormViewService.factory.$inject = [ 'dataService' ];
export default CriteriaStatusFormViewService;
