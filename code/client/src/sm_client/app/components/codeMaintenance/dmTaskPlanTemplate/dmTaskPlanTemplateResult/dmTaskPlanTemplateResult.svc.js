// LINT_TAG 8D174650F51B024D0CE00BCAA7E14B49B0DDA7C2CA6CBBBC7D6D255FCFDBAA27
'use strict';
import $log from 'hlog';

class dmTaskPlanTemplateResultService {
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
                "caption":      lang.TASK_COMPLETION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'preventPriorTaskEditSeq' ? 'preventPriorTaskEditSeq' : null,
                "caption":      lang.DELETE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskPlanType' ? 'taskPlanType' : null,
                "caption":      lang.ASSIGNED_TO,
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
        return new dmTaskPlanTemplateResultService(dataService);
    }
}


dmTaskPlanTemplateResultService.factory.$inject = ['dataService'];
export default dmTaskPlanTemplateResultService;