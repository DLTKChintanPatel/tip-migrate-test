// LINT_TAG 4896681B6DF93438D4C55E683E452C2E30EDD7312D873C3C0D82D15865AD9322
'use strict';
import $log from 'hlog';

class InspectionLevelLotQtyRelService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getLotQtyRelCurrentGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'codeLetter',
                "caption":   lang.LOT_QUANTITY_CODE,
                "maxLength": '1',
                "dataType":  'string'
            },
            {
                "alignment": 'center',
                "dataField": 'lotSize',
                "caption":   lang.LOT_QUANTITY,
                "dataType":  'number',
                "maxLength": '10'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                'allowEditing': false
            },
        ];
        return columns;
    }

    getInspToLotQtyList(params) {
        return this.dataService.getInspToLotQtyList(params).then(result => result.data);
    }

    inspToLotQtySaveOrUpdate(params) {
        return this.dataService.inspToLotQtySaveOrUpdate(params).then(result => result.data);
    }

    static factory (dataService) {
        return new InspectionLevelLotQtyRelService(dataService);
    }
}

InspectionLevelLotQtyRelService.factory.$inject = [ 'dataService' ];
export default InspectionLevelLotQtyRelService;

