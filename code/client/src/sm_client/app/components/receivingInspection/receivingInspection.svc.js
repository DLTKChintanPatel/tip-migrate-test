// LINT_TAG A2A1E74931F337D4788B9624AD7EEC0AE62B23B199839753F08E26B2D88A4562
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