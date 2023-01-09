// LINT_TAG 66A50307721EC6E948FA62BDC753DB68ABF0F69A4CAAD4FEE8053890693C35C6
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
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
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