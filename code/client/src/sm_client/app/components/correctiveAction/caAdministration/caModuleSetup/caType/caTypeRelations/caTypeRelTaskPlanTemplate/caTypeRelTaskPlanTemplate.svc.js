// LINT_TAG 9B7E5E2B8FB41DE14723850167BE1CA5B7ED2040C3679032DD9E483F517DDE6C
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
        return new CaTypeRelTaskPlanTemplateService(dataService);
    }
}

CaTypeRelTaskPlanTemplateService.factory.$inject = [ 'dataService' ];
export default CaTypeRelTaskPlanTemplateService;