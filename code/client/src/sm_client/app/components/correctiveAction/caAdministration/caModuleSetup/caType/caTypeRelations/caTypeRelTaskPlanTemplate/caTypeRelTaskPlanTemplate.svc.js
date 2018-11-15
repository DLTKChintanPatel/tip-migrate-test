// LINT_TAG D4FD33000645687B921C1951AD56030285F43AEE6CEC925DD13FBE704B8581E6
'use strict';

class CaTypeRelTaskPlanTemplateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeTaskPlanTempRelList(params) {
        return this.dataService.getCaTypeTaskPlanTempRelList(params).then(result => result.data);
    }

    updateSaveCaTypeTaskPlanTempRelRecord(params) {
        return this.dataService.updateSaveCaTypeTaskPlanTempRelRecord(params).then(result => result.data);
    }

    deleteCaTypeTaskPlanTempRelRecord(params) {
        return this.dataService.deleteCaTypeTaskPlanTempRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'templateName',
                caption: lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                alignment: 'center',
                dataField: 'templateDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new CaTypeRelTaskPlanTemplateService(dataService);
    }
}

CaTypeRelTaskPlanTemplateService.factory.$inject = ['dataService'];
export default CaTypeRelTaskPlanTemplateService;