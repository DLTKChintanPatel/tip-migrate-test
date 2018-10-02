// LINT_TAG 92AA51132F9EA21FDE4BFF4F5ECB3A62E0929FD52B8C575FBA5D6ACFF6C4EBEB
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