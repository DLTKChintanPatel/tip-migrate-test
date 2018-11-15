// LINT_TAG C4C1370F06E32127F9F28F1D115D1047863617063CC8A06115BC8F30202E2910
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