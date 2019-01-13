// LINT_TAG 5FBD690315F0668BD3B795C99CE4D7169F4DB21650F9C91AB13BC65BA9F7AB21
'use strict';

class CostWorkTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'costWorkType',
                caption: lang.COST_WORK_TYPE
            },
            {
                alignment: 'center',
                dataField: 'costWorkTypeDesc',
                caption: lang.DESCRIPTION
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
        return new CostWorkTypeListService(dataService);
    }
}

CostWorkTypeListService.factory.$inject = ['dataService'];
export default CostWorkTypeListService;
