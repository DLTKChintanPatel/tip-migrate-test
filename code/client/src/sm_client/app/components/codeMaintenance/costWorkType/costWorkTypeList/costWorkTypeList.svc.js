// LINT_TAG A8B570ABAF4576A7E451FC9502D82CD8E991E3EBFE14EA6175227EE5B494A66E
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
