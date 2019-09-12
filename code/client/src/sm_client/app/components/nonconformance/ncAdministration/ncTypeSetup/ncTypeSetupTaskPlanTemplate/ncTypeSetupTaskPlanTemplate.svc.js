// LINT_TAG AD1997BA4F0B28D13DFAE3874222521F23F1D5E3B43451C4CCAEAEE5161C3EBF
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

    getDispositionCodeListForNcType(request) {
        return this.dataService.getDispositionCodeListForNcType(request).then(result => result.data);
    }

    getTaskPlanTemplate(request) {
        return this.dataService.getNcTaskPlanTemplateList(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory (dataService) {
        return new ncTypeSetupTaskPlanTemplateService(dataService);
    }
}

ncTypeSetupTaskPlanTemplateService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupTaskPlanTemplateService;
