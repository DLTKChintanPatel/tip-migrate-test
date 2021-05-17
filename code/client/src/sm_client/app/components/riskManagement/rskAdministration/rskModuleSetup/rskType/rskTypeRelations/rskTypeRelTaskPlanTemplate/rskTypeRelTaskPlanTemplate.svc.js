// LINT_TAG D6A8072CBE35B2654732B716E1CEAF151955FD06C7DCA0FB6D19BA809AEB5D76
'use strict';

class RskTypeRelTaskPlanTemplateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeTaskPlanTempRelList(params) {
        return this.dataService.getRskTypeTaskPlanTempRelList(params).then(result => result.data);
    }

    updateSaveRskTypeTaskPlanTempRelRecord(params) {
        return this.dataService.updateSaveRskTypeTaskPlanTempRelRecord(params).then(result => result.data);
    }

    deleteRskTypeTaskPlanTempRelRecord(params) {
        return this.dataService.deleteRskTypeTaskPlanTempRelRecord(params).then(result => result.data);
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
        return new RskTypeRelTaskPlanTemplateService(dataService);
    }
}

RskTypeRelTaskPlanTemplateService.factory.$inject = ['dataService'];
export default RskTypeRelTaskPlanTemplateService;