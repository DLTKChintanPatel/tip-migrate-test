// LINT_TAG C1D26F2B64AD21DDBFC3C707E0B450D95114B2B7D20C8117EE93C20E0A02B96C
'use strict';
class gtMasterTestStationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTestStationAuditTrail(params) {
        return this.dataService.getTestStationAuditTrail(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new gtMasterTestStationService( dataService );
    }
}
gtMasterTestStationService.factory.$inject = [ 'dataService' ];
export default gtMasterTestStationService;