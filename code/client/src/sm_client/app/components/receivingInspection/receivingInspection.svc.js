// LINT_TAG 89DEACED6A7DFAA321FB1C7644381F88DB8F346D414D3EBE67B6DB851EFFC2A9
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

    saveRITransactList(params) {
        return this.dataService.saveRITransactList(params).then(result => result.data);
    }

    getRiCriteriaList(params) {
        return this.dataService.getRiCriteriaList(params).then(result =>  result.data);
    }

    static factory ( dataService ) {
        return new ReceivingInspectionService( dataService );
    }
}

ReceivingInspectionService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionService;