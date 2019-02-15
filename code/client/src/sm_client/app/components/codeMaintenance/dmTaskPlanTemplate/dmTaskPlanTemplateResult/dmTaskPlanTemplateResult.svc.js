// LINT_TAG EFE81D72BA182249170527F1B7A8CADAF6A7117FBED98A28C1EC0893CFFBC81B
'use strict';
import $log from 'hlog';

class dmTaskPlanTemplateResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption": lang.TASK_CODE,
                "cssClass": 'uppercase'
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption": lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                dataType: 'number',
                "caption": lang.TASK_SEQUENCE,
            },
            {
                "alignment": 'center',
                "dataField": 'taskCompletion',
                "caption": lang.TASK_COMPLETION,
                cellTemplate: function (cellElement, cellInfo) {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxRadioGroup({
                            items: [{
                                text: lang.PRE_APPROVAL,
                                id: 'P'
                            }, {
                                text: lang.POST_APPROVAL,
                                id: 'T'
                            }],
                            valueExpr: 'id',
                            value: cellInfo.data.taskCompletion == 'T' ? 'T' : 'P',
                            layout: 'horizontal',
                            readOnly: true
                        })
                },
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang.DATE_REVISED,
                dataType: 'date',
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption": lang.ASSIGNED_TO,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
        ];
        return columns;
    }

    getTaskTemplateLowerList(params) {
        return this.dataService.getGTaskPlanTemplateLowerList(params).then(result => result.data);
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new dmTaskPlanTemplateResultService(dataService);
    }
}


dmTaskPlanTemplateResultService.factory.$inject = ['dataService'];
export default dmTaskPlanTemplateResultService;
