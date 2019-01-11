// LINT_TAG A2BAEADFCF6D67C7FC3E754AD48CC07615670115CC9661605E1DD9B8E136E4C1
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
