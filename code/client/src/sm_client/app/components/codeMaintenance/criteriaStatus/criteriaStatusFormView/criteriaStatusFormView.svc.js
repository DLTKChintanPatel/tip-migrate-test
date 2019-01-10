// LINT_TAG 88859323930EC49666F72F85FE8D1E7CEABA3AA5207C15FB14F62E68AA59B8A9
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
