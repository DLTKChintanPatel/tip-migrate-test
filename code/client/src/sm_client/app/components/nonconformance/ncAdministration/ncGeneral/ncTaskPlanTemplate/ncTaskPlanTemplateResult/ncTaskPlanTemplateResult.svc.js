// LINT_TAG C2B3F04C2F08E63D7047EF74E071C7DF022EBC7AB2CC53104A03670FF60C79FD
'use strict';
import $log from 'hlog';

class ncTaskPlanTemplateResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, taskPlanTypeList) {
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'taskCode',
                "caption":       lang.TASK_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'taskDesc',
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
                "alignment":    'center',
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'preventPriorTaskEditSeq',
                "caption":      lang.PREVENT_PRIOR_TASK_EDIT_INCOM_AT_NC,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function (container, options) {
                    let taskType = taskPlanTypeList.find( x => x.id === options.data.preventPriorTaskEditSeq );
                    container[0].innerText = taskType ? taskType.name : options.data.preventPriorTaskEditSeq;
                },
                "width": 230
            },
            {
                "alignment":    'center',
                "dataField":    'taskPlanType',
                "caption":      lang.TASK_PLAN_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function (container, options) {
                    let taskType = taskPlanTypeList.find( x => x.id === options.data.taskPlanType );
                    container[0].innerText = taskType ? taskType.name : options.data.taskPlanType;
                }
            },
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
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption":   lang.ASSIGNED_TO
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
        return new ncTaskPlanTemplateResultService(dataService);
    }
}

ncTaskPlanTemplateResultService.factory.$inject = [ 'dataService' ];
export default ncTaskPlanTemplateResultService;