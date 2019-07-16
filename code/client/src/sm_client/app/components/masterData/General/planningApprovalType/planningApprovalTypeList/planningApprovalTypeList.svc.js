// LINT_TAG 2C1FDEA3C231636C23659EC8674A3F640AE605A6E81FA86EC77592DF54514229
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
