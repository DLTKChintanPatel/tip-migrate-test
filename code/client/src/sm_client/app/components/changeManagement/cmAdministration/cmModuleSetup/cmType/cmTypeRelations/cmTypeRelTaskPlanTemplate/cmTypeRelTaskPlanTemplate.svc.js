// LINT_TAG 91C721BF79280528C93362D214775BD83BB6EC4F6B3B5DD68EB21DF376F8CAEA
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