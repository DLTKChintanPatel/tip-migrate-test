// LINT_TAG 898E4A915423F258504337E37A0CF2FA18CB1C50008B5D6C750746AC018E23EE
'use strict';
import $log from 'hlog';

class caTaskPlanTemplateResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, taskPlanTypeList) {
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'correctCode',
                "caption":       lang.CORRECTIVE_ACTION_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'correctLongDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "dataType":     'number',
                "caption":      lang.TASK_SEQUENCE,
                "allowEditing": true
            },
            {
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption":   lang.ASSIGNED_TO
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'skillLevel' ? 'skillLevel' : null,
            //     "caption":      lang.SKILL_LEVEL,
            //     "allowEditing": false,
            //     "cssClass":     'readonly'
            // },
            // {
            //     "alignment":    'center',
            //     "dataField":    'preventPriorTaskEditSeq' ? 'preventPriorTaskEditSeq' : null,
            //     "caption":      lang.PREVENT_PRIOR_TASK_EDIT_ICAOM_AT_CA,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            //     cellTemplate: function (container, options) {
            //         let taskType = taskPlanTypeList.find( x => x.id === options.data.elementType );
            //         container[0].innerText = taskType ? taskType.name : options.data.elementType;
            //     }
            // },
            // {
            //     "alignment":    'center',
            //     "dataField":    'taskPlanType' ? 'taskPlanType' : null,
            //     "caption":      lang.TASK_PLAN_TYPE,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            //     cellTemplate: function (container, options) {
            //         let taskType = taskPlanTypeList.find( x => x.id === options.data.elementType );
            //         container[0].innerText = taskType ? taskType.name : options.data.elementType;
            //     }
            // },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getTaskPlanTypeList(lang) {
        let elementTypes = [
            { "id": 'B', "name": lang.BOTH },
            { "id": 'D', "name": lang.WAITING_DISPO },
            { "id": 'N', "name": lang.NO_RESTRICTION },
            { "id": 'W', "name": lang.WAITING_CLOSURE },
            { "id": 'I', "name": lang.INSPECTION_ONLY },
            { "id": 'T', "name": lang.TASK_ONLY },
        ];
        return elementTypes;
    }

    static factory (dataService) {
        return new caTaskPlanTemplateResultService(dataService);
    }
}

caTaskPlanTemplateResultService.factory.$inject = [ 'dataService' ];
export default caTaskPlanTemplateResultService;
