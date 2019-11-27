// LINT_TAG B9FC95DB7103869AC2A84517416AE1FDE520BE62144CFD82F862BD6328D9E505
'use strict';

class dmTaskCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'taskCode',
                caption: lang.TASK_CODE
            },
            {
                alignment: 'center',
                dataField: 'taskDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'appliesToDM',
                caption: lang.APPLIES_TO_DM
            },
            {
                alignment: 'center',
                dataField: 'taskPlanCompletion',
                caption: lang.TASK_COMPLETION,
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
                            value: cellInfo.data.taskPlanCompletion == 'P' ? 'P' : 'T',
                            layout: 'horizontal',
                            readOnly: true,
                        });
                }
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new dmTaskCodeListService(dataService);
    }
}

dmTaskCodeListService.factory.$inject = ['dataService'];
export default dmTaskCodeListService;
