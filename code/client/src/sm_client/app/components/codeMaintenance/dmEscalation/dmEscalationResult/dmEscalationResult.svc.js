// LINT_TAG CE390F060E6947767B6355D308BE2F0E82452828F4809EAF9CD966EFE0091E7E
'use strict';
import $log from 'hlog';

class dmEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
	validateAssignToDataForNc(request){
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    static factory (dataService) {
        return new dmEscalationResultService(dataService);
    }
}


dmEscalationResultService.factory.$inject = ['dataService'];
export default dmEscalationResultService;