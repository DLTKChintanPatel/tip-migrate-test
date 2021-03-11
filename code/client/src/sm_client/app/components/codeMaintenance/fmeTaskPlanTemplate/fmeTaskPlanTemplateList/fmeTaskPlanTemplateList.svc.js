// LINT_TAG 6D0C9C433AD744EBE2695C7206EA9C64F3C11076F54FF10BC3257A2392B76DDA
'use strict';
import $log from 'hlog';

class fmeTaskPlanTemplateListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'templateName',
            "caption":   lang.TASK_PLAN_TEMPLATE_NAME
        },
        {
            "alignment": 'center',
            "dataField": 'templateDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToFME',
            "caption":            lang.APPLIES_TO_FME,
            "calculateCellValue": function (data) {
                let cellValue = (data.appliesToFME == true) ? 'T' : 'F';
                return cellValue;
            }
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }

    static factory(dataService) {
        return new fmeTaskPlanTemplateListService(dataService);
    }
}

fmeTaskPlanTemplateListService.factory.$inject = [ 'dataService' ];
export default fmeTaskPlanTemplateListService;
