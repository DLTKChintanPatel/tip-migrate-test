// LINT_TAG 12B40EF48E7A589DAA8746BD948D1EA0E0C84D8CD10714A17C7C5BB52F31D82E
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

