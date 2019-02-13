// LINT_TAG E00011B8D9CF4AAA748EFA30CEA81664674999949E04A18DE4414FF073C231D5
'use strict';
import $log from 'hlog';

class traceableElementTransactionsFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, taskPlanTypeList) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'correctCode',
                "caption":      lang.CORRECTIVE_ACTION_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'correctDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "caption":      lang.TASK_SEQUENCE,
                "allowEditing": false,
                "cssClass":     'readonly'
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
                "dataField":    'assignTo',
                "caption":      lang.ASSIGNED_TO,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }
    static factory (dataService) {
        return new traceableElementTransactionsFormViewService(dataService);
    }
}


traceableElementTransactionsFormViewService.factory.$inject = ['dataService'];
export default traceableElementTransactionsFormViewService;
