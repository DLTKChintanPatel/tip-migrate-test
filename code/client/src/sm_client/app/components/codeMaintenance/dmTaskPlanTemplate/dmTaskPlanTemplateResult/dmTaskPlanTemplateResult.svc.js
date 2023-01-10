// LINT_TAG CFDD88834C14090F5267B2F183E201EC6DC34E72F6149D0C843F52E40BB1F5ED
'use strict';
import $log from 'hlog';

class dmTaskPlanTemplateResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang, self) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'taskCode',
            "caption":   self.domain.fromModule == 'CM' ? lang.CM_TASK_CODE : lang.TASK_CODE,
            "cssClass":  'uppercase'
        },
        {
            "alignment":    'center',
            "dataField":    'taskDesc',
            "caption":      lang.DESCRIPTION,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'header',
            "caption":            lang.HEADER,
            "allowEditing":       false,
            "cssClass":           'readonly',
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                let cellvalue = (data.header == 'T') ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'taskSequence',
            "dataType":  'number',
            "caption":   lang.TASK_SEQUENCE,
        },
        {
            "alignment":    'center',
            "dataField":    'taskCompletion',
            "caption":      lang.TASK_COMPLETION,
            "cellTemplate": function (cellElement, cellInfo) {
                $('<div>')
                    .appendTo(cellElement)
                    .dxRadioGroup({
                        "items": [ {
                            "text": lang.PRE_APPROVAL,
                            "id":   'P'
                        }, {
                            "text": lang.POST_APPROVAL,
                            "id":   'T'
                        } ],
                        "valueExpr": 'id',
                        "value":     cellInfo.data.taskCompletion == 'T' ? 'T' : 'P',
                        "layout":    'horizontal',
                        "readOnly":  true
                    });
            },
            "allowEditing": false,
            "cssClass":     'readonly'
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
            "alignment": 'center',
            "dataField": 'assignTo',
            "caption":   lang.ASSIGNED_TO,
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

dmTaskPlanTemplateResultService.factory.$inject = [ 'dataService' ];
export default dmTaskPlanTemplateResultService;
