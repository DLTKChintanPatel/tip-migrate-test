// LINT_TAG B8EC0F04BAEE092E205E17E065EE4E6205DDC1C466A3DC25A4950DFB9FEDD282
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
            "dataField":          'appliesToCm',
            "caption":            lang.APPLIES_TO_CM,
            "calculateCellValue": function (data) {
                let cellValue = (data.appliesToCm == true) ? 'T' : 'F';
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
