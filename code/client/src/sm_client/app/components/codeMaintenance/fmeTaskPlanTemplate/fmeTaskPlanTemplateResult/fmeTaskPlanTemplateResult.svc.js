// LINT_TAG A83AAD0F3918E0745047089524D9E687AB957036CCD85DC420C264E7E56A8B26
'use strict';
import $log from 'hlog';

class fmeTaskPlanTemplateResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": "item",
            "caption":   lang.ITEM,
        },
        {
            "alignment": 'center',
            "dataField": "functions",
            "caption":   lang.FUNCTIONS,
        },
        {
            "alignment": 'center',
            "dataField": "requirements",
            "caption":   lang.REQUIREMENTS,
        },
        {
            "alignment": 'center',
            "dataField": 'taskSequence',
            "dataType":  'number',
            "caption":   lang.TASK_SEQUENCE,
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
        },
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
