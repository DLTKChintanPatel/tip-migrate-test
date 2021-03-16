// LINT_TAG BEFF2EA50CEEB49155864E2CF310DC124D2E9055FE91FE60685EEA57C31DEBAB
'use strict';
import $log from 'hlog';

class fmeTaskPlanTemplateResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "dataType":  'number',
                "caption":   lang.LINE_NO
            },
            {
                "alignment": 'center',
                "dataField": "item",
                "caption":   lang.ITEM,
                "width":     300
            },
            {
                "alignment": 'center',
                "dataField": "functions",
                "caption":   lang.FUNCTIONS,
                "width":     300
            },
            {
                "alignment": 'center',
                "dataField": "requirements",
                "caption":   lang.REQUIREMENTS,
                "width":     300
            },
            {
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption":   lang.ASSIGNED_TO,
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly',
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

    getTaskTemplateLowerList(params) {
        return this.dataService.getFmeTaskPlanTemplateLowerList(params).then(result => result.data);
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateOrDeleteFmeTaskPlanTemplateLowerList(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new fmeTaskPlanTemplateResultService(dataService);
    }
}

fmeTaskPlanTemplateResultService.factory.$inject = [ 'dataService' ];
export default fmeTaskPlanTemplateResultService;
