// LINT_TAG 496074A13D32C71EF9176A77AC0D75F3DA1E770B6CA775E0B64F8437FE4C2C71
'use strict';

class PlanningApprovalTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPlanningApprovalTypeListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'planningApprovalType',
                caption: lang.APPROVAL_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'planningApprovalDesc',
                caption: lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType: 'date'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new PlanningApprovalTypeListService(dataService);
    }
}

PlanningApprovalTypeListService.factory.$inject = ['dataService'];
export default PlanningApprovalTypeListService;
