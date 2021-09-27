// LINT_TAG 744D42EE0D46668A247978F3DCC2A748634CBC0EF36986F0CDA7CCBE9BDCDB3
'use strict';

class mdTaskCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'taskCode',
            "caption":   lang.TASK_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'taskDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToDM',
            "caption":   lang.APPLIES_TO_DM
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToAPQ',
            "caption":   lang.APPLIES_TO_APQ
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToCM',
            "caption":   lang.APPLIES_TO_CM
        },
        {
            "alignment":    'center',
            "dataField":    'taskPlanCompletion',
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
                        "value":     cellInfo.data.taskPlanCompletion == 'P' ? 'P' : 'T',
                        "layout":    'horizontal',
                        "readOnly":  true,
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
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'header',
            "caption":   lang.HEADER
        },
        {
            "alignment": 'center',
            "dataField": 'riskAssesmentRequired',
            "caption":   lang.RISK_ASSESMENT_REQUIRED
        },
        {
            "alignment": 'center',
            "dataField": 'alwScheduleStatImpactApq',
            "caption":   lang.IMPACT_SCHEDULE_STATUS
        }
        ];
        return columns;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new mdTaskCodeListService(dataService);
    }
}

mdTaskCodeListService.factory.$inject = [ 'dataService' ];
export default mdTaskCodeListService;
