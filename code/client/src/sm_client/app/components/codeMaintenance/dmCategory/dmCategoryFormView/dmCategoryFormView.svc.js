// LINT_TAG BB2D42E3C637DE68C8A917080EAE84863F9125BC1AB18989A7F8A4A58DD7E149
'use strict';

class dmCategoryFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDMCatToApprovalList(params) {
        return this.dataService
                   .getDMCatToApprovalList(params)
                   .then(result => result.data);
    }
    updateDMCatToApproval(params) {
        return this.dataService
                   .updateDMCatToApproval(params)
                   .then(result => result.data);
    }
    deleteDMCatToApprovalRecord(params) {
        return this.dataService
                   .deleteDMCatToApprovalRecord(params)
                   .then(result => result.data);
    }

    static factory ( dataService ) {
        return new dmCategoryFormViewService( dataService );
    }

    updateSaveDmCategory(params) {
        
    }
}

dmCategoryFormViewService.factory.$inject = [ 'dataService' ];
export default dmCategoryFormViewService;
