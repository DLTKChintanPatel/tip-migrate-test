// LINT_TAG C3D486BAF5DE9A79134978DB5224426021084EF38C495BD7DC9EDE49C433E1B0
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

			
