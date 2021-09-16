// LINT_TAG 715ECBE948726EBB7D871A2AA3FBCA98441C8D9F2DFFC413B2491AF1DFC29A41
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
            "alignment":          'center',
            "dataField":          'appliesToCM',
            "caption":            lang.APPLIES_TO_CM,
            "calculateCellValue": function (data) {
                let cellValue = (data.appliesToCM == true) ? 'T' : 'F';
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
