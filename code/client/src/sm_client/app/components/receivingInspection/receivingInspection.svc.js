// LINT_TAG FF1E7DE9044BA391A74521F6EDC44C9688AD700B344204DB41214E98781D1DC8
'use strict';

class ReceivingInspectionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateRiIdentificationRecord(params) {
        return this.dataService.updateRiIdentificationRecord(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ReceivingInspectionService( dataService );
    }
}

ReceivingInspectionService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionService;