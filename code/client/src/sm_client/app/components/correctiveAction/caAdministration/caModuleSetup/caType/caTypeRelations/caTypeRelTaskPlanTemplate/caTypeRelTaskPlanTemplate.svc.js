// LINT_TAG 38B168D4BA1DACA35B3ABEAE9F7AA8B81D495885A7673472AC85E4061FB07D53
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