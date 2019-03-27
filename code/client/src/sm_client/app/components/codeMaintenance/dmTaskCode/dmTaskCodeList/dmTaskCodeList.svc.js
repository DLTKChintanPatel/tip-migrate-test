// LINT_TAG CA4F915C47B39668C547BCB63C74B637F7152B0E77E7A2029041E25EF76968DE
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
                caption: lang.DATE_REVISED,
                dataType : 'date'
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
