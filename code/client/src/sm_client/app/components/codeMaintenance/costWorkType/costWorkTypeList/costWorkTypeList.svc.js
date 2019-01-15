// LINT_TAG 1184B34F92BB16F4F85DAD77581F0F5D72D3582409EE143B91D99EF9597765D8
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
