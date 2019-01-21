// LINT_TAG D2DE4152D9BBD4F34CCE6C37CE92968AAEC8C772C4760E42D2AC76F2229A1181
'use strict';
import $log from 'hlog';

class InspectionLevelLotQtyRelService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getLotQtyRelCurrentGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'codeLetter',
                caption: lang.LOT_QUANTITY_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'lotSize',
                caption: lang.LOT_QUANTITY,
                dataType: 'number'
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

InspectionLevelLotQtyRelService.factory.$inject = ['dataService'];
export default InspectionLevelLotQtyRelService;

			
