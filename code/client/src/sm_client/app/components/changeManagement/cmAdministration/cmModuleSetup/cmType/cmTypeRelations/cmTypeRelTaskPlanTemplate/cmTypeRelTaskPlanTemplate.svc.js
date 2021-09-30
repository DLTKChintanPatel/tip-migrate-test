// LINT_TAG 59ED41468EBE00801D72053CB814519D9C3A5D02DC567A8DB1948DEE9B6AE485
'use strict';

class CmTypeRelTaskPlanTemplateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTypeTaskPlanTempRelList(params) {
        return this.dataService.getCmTypeTaskPlanTempRelList(params).then(result => result.data);
    }

    updateSaveCmTypeTaskPlanTempRelRecord(params) {
        return this.dataService.updateSaveCmTypeTaskPlanTempRelRecord(params).then(result => result.data);
    }

    deleteCmTypeTaskPlanTempRelRecord(params) {
        return this.dataService.deleteCmTypeTaskPlanTempRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'templateDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CmTypeRelTaskPlanTemplateService(dataService);
    }
}

CmTypeRelTaskPlanTemplateService.factory.$inject = [ 'dataService' ];

export default CmTypeRelTaskPlanTemplateService;