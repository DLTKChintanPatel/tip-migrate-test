// LINT_TAG 71E63BE880D5B7CB18330CF5FAEBD00775A748F08D0B16871EF852F2D28D05C3
'use strict';

class FmeTypeRelTaskPlanTemplateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getFmeTypeTaskPlanTempRelList(params) {
        return this.dataService.getFmeTypeTaskPlanTempRelList(params).then(result => result.data);
    }

    updateSaveFmeTypeTaskPlanTempRelRecord(params) {
        return this.dataService.updateSaveFmeTypeTaskPlanTempRelRecord(params).then(result => result.data);
    }

    deleteFmeTypeTaskPlanTempRelRecord(params) {
        return this.dataService.deleteFmeTypeTaskPlanTempRelRecord(params).then(result => result.data);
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
        return new FmeTypeRelTaskPlanTemplateService(dataService);
    }
}

FmeTypeRelTaskPlanTemplateService.factory.$inject = [ 'dataService' ];

export default FmeTypeRelTaskPlanTemplateService;