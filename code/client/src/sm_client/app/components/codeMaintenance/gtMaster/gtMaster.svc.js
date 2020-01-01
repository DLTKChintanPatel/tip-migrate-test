// LINT_TAG F8E4E3671326B6A44830DB5A269D4F0A4E8C02E55BEF94C08DB97CAC541CBADD
'use strict';

class GTMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveCopyWizardGtMasterRecords(params) {
        return this.dataService.saveCopyWizardGtMasterRecord(params).then(result => result.data);
    }

    getGtMaster(params) {
        return this.dataService.listGTMaster(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GTMasterService( dataService );
    }
}

GTMasterService.factory.$inject = [ 'dataService' ];
export default GTMasterService;
