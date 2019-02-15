// LINT_TAG 4CE9EDC9182404E07E8B17143F0473BE3DED04322046E7C3899D715B4E786191
'use strict';
import $log from 'hlog';

class dmTaskPlanTemplateListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'templateName',
                caption: lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                alignment: 'center',
                dataField: 'templateDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'appliesToDM',
                caption: lang.APPLIES_DM,
                calculateCellValue: function (data) {
                    let cellValue = (data.appliesToDM == true) ? 'T' : 'F';
                    return cellValue;
                }
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new dmTaskPlanTemplateListService(dataService);
    }
}

dmTaskPlanTemplateListService.factory.$inject = ['dataService'];
export default dmTaskPlanTemplateListService;
