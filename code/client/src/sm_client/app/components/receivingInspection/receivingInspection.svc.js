// LINT_TAG C14213F27546B6ED2DB8EB7EAE25E0D39A43364C007AFDE6280061AB79813D8B
'use strict';

class ReceivingInspectionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateRiIdentificationRecord(params) {
        return this.dataService.updateRiIdentificationRecord(params).then(result => result.data);
    }

    getRiCriteriaPreview(params) {
        return this.dataService.getRiCriteriaPreview(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ReceivingInspectionService( dataService );
    }
}

ReceivingInspectionService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionService;