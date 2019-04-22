// LINT_TAG 95E4EA2A26D9322AF35DFE897C941ABA3E405FBFA58F00C33BEB959B9767F06A
'use strict';

class PlanningTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'planningType',
                caption: lang.PLANNING_TYPE
            },
            {
                alignment: 'center',
                dataField: 'planningDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'isDefault',
                caption: lang.DEFAULT
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new PlanningTypeListService(dataService);
    }
}

PlanningTypeListService.factory.$inject = ['dataService'];
export default PlanningTypeListService;
