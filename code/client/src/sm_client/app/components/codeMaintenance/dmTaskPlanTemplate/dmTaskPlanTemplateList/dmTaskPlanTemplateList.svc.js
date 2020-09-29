// LINT_TAG BAD453B77CC5152A9B086CF721625CF3F6A1C1CFF2D56768EF8BCF0B5AD6E0A1
'use strict';
import $log from 'hlog';

class dmTaskPlanTemplateListService {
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
            "dataField":          'appliesToDM',
            "caption":            lang.APPLIES_TO_DM,
            "calculateCellValue": function (data) {
                let cellValue = (data.appliesToDM == true) ? 'T' : 'F';
                return cellValue;
            }
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToAPQ',
            "caption":            lang.APPLIES_TO_APQ,
            "calculateCellValue": function (data) {
                let cellValue = (data.appliesToAPQ == true) ? 'T' : 'F';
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
        return new dmTaskPlanTemplateListService(dataService);
    }
}

dmTaskPlanTemplateListService.factory.$inject = [ 'dataService' ];
export default dmTaskPlanTemplateListService;
