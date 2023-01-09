// LINT_TAG 2483FAD26D29C986EA0B9371D0508C51881A4A11703ED5FBDC2296C7E5C3C6F9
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
        return new CaTypeRelTaskPlanTemplateService(dataService);
    }
}

CaTypeRelTaskPlanTemplateService.factory.$inject = [ 'dataService' ];
export default CaTypeRelTaskPlanTemplateService;