// LINT_TAG C67B690CDBDA17830579CB137A4BF345A151A7AAE80D002463C20F6F642E77A5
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
                alignment: 'center',
                dataField: '',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: '',
                caption: lang.DATE_REVISED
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
