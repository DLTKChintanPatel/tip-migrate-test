// LINT_TAG 5317284F8EFBC6954430DCC1065B583DA4D41CC43DE5DCFF514FC23AC3B896E4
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
                dataField: 'lotQtyCode',
                caption: lang.LOT_QUANTITY_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.LOT_QUANTITY
            },
        ];
        return columns;

    }

    getInspToLotQtyList(params) {
        return this.dataService.getInspToLotQtyList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new InspectionLevelLotQtyRelService(dataService);
    }
}

InspectionLevelLotQtyRelService.factory.$inject = ['dataService'];
export default InspectionLevelLotQtyRelService;

			
