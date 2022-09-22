// LINT_TAG 5484426B37BCE9F795727F523AC6C736F092EDB0A3216F1084172B3C94F09F2E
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
        return new CmTypeRelTaskPlanTemplateService(dataService);
    }
}

CmTypeRelTaskPlanTemplateService.factory.$inject = [ 'dataService' ];

export default CmTypeRelTaskPlanTemplateService;