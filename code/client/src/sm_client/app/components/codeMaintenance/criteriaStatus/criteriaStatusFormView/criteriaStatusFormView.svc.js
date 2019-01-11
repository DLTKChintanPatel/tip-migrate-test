// LINT_TAG 4535509FCEFA6C76ED3DDF7389E45219C126C112152AEA18A8D97D524F5A2B3D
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
