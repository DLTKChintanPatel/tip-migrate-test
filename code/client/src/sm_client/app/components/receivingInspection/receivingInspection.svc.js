// LINT_TAG B8C33B47ED0F0B2BAD364CE036CA0D65A24CFC14FFE8EF2C08D025BE7036EE07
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