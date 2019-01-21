// LINT_TAG 79A43C02DB890C9C6B3B66E2A01E8C3A78972C3159A00DF636466F28B23CCF98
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

			
