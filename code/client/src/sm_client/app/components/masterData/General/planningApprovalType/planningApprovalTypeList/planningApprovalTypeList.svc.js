// LINT_TAG FA963C8262BEC9BCC34718AB53463572F4D9578C1E6CD745A85302E8AF6631E2
'use strict';

class PlanningApprovalTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPlanningApprovalTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   lang.APPROVAL_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment":          'center',
                "dataField":          'requireCompleteCm',
                "caption":            lang.REQUIRE_COMPLETE_CM_RECORD_FOR_MFG_PLAN_REVISION_APPROVAL,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.requireCompleteCm == 'T' || data.requireCompleteCm == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "format":    'MM/dd/yyyy hh:mm',
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new PlanningApprovalTypeListService(dataService);
    }
}

PlanningApprovalTypeListService.factory.$inject = [ 'dataService' ];
export default PlanningApprovalTypeListService;
