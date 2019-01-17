// LINT_TAG 4941550D1A469284E41251E2300D450611F1F2C1E08ED06F84418A995C9EE51E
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

			
