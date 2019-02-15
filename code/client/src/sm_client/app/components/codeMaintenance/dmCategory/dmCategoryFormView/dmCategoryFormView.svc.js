// LINT_TAG 99F83E8F01565903ABDCF73D99E009F17C6B9202D0013075C8D8DC5E2A1D138B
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
        return this.dataService
                   .saveDmCategoryData(params)
                   .then(result => result.data);
    }
}

dmCategoryFormViewService.factory.$inject = [ 'dataService' ];
export default dmCategoryFormViewService;
