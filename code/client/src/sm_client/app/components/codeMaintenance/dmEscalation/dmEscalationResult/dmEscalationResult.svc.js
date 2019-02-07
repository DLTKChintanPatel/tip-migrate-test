// LINT_TAG FB1F82FB82F6224125452E80DBE82188A358D53B70AD6C6BD439DA9E430DE8C2
'use strict';
import $log from 'hlog';

class dmEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
    updateRecord(params) {
        return this.dataService.updateDmEscalationRecord(params).then(result => result.data);
    }

    static factory (dataService) {
        return new dmEscalationResultService(dataService);
    }
}


dmEscalationResultService.factory.$inject = ['dataService'];
export default dmEscalationResultService;