// LINT_TAG DA3E8F9BD2BA27DAA7C9004271E14523C5BAF4875141F09393EF955C4A70A6A3
'use strict';

class CostWorkTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'costWorkType',
                "caption":   lang.COST_WORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'costWorkTypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CostWorkTypeListService(dataService);
    }
}

CostWorkTypeListService.factory.$inject = [ 'dataService' ];
export default CostWorkTypeListService;
