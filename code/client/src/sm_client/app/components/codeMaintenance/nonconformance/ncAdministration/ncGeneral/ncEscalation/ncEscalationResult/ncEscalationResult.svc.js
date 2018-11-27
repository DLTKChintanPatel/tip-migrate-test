// LINT_TAG 65C66F059DFBEA00E2A0D057D95F688DFFF961E3985B95CF6D3657AD0292005F
'use strict';
import $log from 'hlog';

class ncEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
	validateAssignToDataForNc(request){
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    static factory (dataService) {
        return new ncEscalationResultService(dataService);
    }
}


ncEscalationResultService.factory.$inject = ['dataService'];
export default ncEscalationResultService;