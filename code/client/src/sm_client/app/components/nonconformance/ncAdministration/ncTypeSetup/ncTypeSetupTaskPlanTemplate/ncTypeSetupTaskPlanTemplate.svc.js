// LINT_TAG 6613CA11D81908B9F170CFF13FAAA9A02A77B5B507EFDC0BEFEBB4B83532DB9F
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

    getTaskPlanTemplate(request) {
        return this.dataService.getNcTaskPlanTemplate(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory (dataService) {
        return new ncTypeSetupTaskPlanTemplateService(dataService);
    }
}

ncTypeSetupTaskPlanTemplateService.factory.$inject = ['dataService'];
export default ncTypeSetupTaskPlanTemplateService;
