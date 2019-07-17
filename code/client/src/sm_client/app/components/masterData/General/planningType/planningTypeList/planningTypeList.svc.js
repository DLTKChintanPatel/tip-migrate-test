// LINT_TAG 7EB6CB929DF49E7571AB2AD85BA94AB9EFF83E723D662DCE979FFF4EBEB5BFD2
'use strict';

class PlanningTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'planningType',
                "caption":   lang.PLANNING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'planningDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'isDefault',
                "caption":   lang.DEFAULT
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModifiedValue',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new PlanningTypeListService(dataService);
    }
}

PlanningTypeListService.factory.$inject = [ 'dataService' ];
export default PlanningTypeListService;
