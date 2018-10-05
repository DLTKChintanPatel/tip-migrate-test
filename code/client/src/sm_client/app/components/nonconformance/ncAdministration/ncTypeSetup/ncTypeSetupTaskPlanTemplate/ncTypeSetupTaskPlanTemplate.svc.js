// LINT_TAG 99B83D9D37AC7A3588760C77D969A436F6416731835F2CC706CFA82C35517873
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
