// LINT_TAG 63A7B5206B983B09D01EBB684135E20DFFB30462FFF521256C63F1A43EA3E938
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
