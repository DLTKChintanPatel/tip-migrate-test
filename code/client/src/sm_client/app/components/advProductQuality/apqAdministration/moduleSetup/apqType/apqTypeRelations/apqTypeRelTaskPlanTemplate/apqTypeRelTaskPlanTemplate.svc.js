// LINT_TAG 91C721BF79280528C93362D214775BD83BB6EC4F6B3B5DD68EB21DF376F8CAEA
'use strict';

class ApqTypeRelTaskPlanTemplateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqTypeTaskPlanTempRelList(params) {
        return this.dataService.getApqTypeTaskPlanTempRelList(params).then(result => result.data);
    }

    updateSaveApqTypeTaskPlanTempRelRecord(params) {
        return this.dataService.updateSaveApqTypeTaskPlanTempRelRecord(params).then(result => result.data);
    }

    deleteApqTypeTaskPlanTempRelRecord(params) {
        return this.dataService.deleteApqTypeTaskPlanTempRelRecord(params).then(result => result.data);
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
        return new ApqTypeRelTaskPlanTemplateService(dataService);
    }
}

ApqTypeRelTaskPlanTemplateService.factory.$inject = [ 'dataService' ];

export default ApqTypeRelTaskPlanTemplateService;