// LINT_TAG B7998330A1D054331EBA847810296B28CB93E13C6C6584569B5CD1EE30592AFF
'use strict';
import $log from 'hlog';

class ncTypeSetupTaskPlanTemplateService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getTaskPlanTemplateListForNcType( params ) {
        return this.dataService.getTaskPlanTemplateListForNcType(params).then(result => result.data);
    }

    updateTaskPlanTemplateListForNcType( params ) {
        return this.dataService.updateTaskPlanTemplateListForNcType(params).then(result => result.data);
    }

    getDispositionCodeListForNcType(request){
        return this.dataService.getDispositionCodeListForNcType(request).then(result => result.data);
    }

    static factory (dataService) {
        return new ncTypeSetupTaskPlanTemplateService(dataService);
    }
}

ncTypeSetupTaskPlanTemplateService.factory.$inject = ['dataService'];
export default ncTypeSetupTaskPlanTemplateService;