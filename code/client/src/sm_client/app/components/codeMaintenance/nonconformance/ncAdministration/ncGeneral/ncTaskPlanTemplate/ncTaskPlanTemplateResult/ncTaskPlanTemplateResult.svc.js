// LINT_TAG C40D958EDED0831116B3948BA53B07EBA78920564E984644AC1DC2F39B68149A
'use strict';
import $log from 'hlog';

class ncTaskPlanTemplateResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, taskPlanTypeList) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'taskCode',
                "caption":      lang.TASK_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'taskDesc' ? 'taskDesc' : null,
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskSequence' ? 'taskSequence' : null,
                "caption":      lang.TASK_SEQUENCE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel' ? 'skillLevel' : null,
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'preventPriorTaskEditSeq' ? 'preventPriorTaskEditSeq' : null,
                "caption":      lang.PREVENT_PRIOR_TASK_EDIT_INCOM_AT_NC,
                "allowEditing": false,
                "cssClass":     'readonly',
                cellTemplate: function (container, options) {
                    let taskType = taskPlanTypeList.find( x => x.id === options.data.elementType );
                    container[0].innerText = taskType ? taskType.name : options.data.elementType;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'taskPlanType' ? 'taskPlanType' : null,
                "caption":      lang.TASK_PLAN_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
                cellTemplate: function (container, options) {
                    let taskType = taskPlanTypeList.find( x => x.id === options.data.elementType );
                    container[0].innerText = taskType ? taskType.name : options.data.elementType;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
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
                "dataField":    'assignTo' ? 'assignTo' : null,
                "caption":      lang.ASSIGNED_TO,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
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
        ]
        return elementTypes;
    }

    static factory (dataService) {
        return new ncTaskPlanTemplateResultService(dataService);
    }
}


ncTaskPlanTemplateResultService.factory.$inject = ['dataService'];
export default ncTaskPlanTemplateResultService;