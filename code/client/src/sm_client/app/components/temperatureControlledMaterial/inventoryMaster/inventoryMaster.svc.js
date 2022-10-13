// LINT_TAG 66B89076EA6B331003F3DBAF697DA50AEC10144E1D3E20378B71D53F5018F5CF
'use strict';

class InventoryMasterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCopyGeneratorGridListGridColumns(lang) {
        return [
            {
                "alignment":    'center',
                "dataField":    'recordCount',
                "allowEditing": false,
                "caption":      lang.NEW_RECORD_COUNT,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'initialRecordQty',
                "dataType":     'number',
                "allowEditing": true,
                "caption":      lang.INITIAL_RECORD_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "dataType":     'string',
                "allowEditing": true,
                "caption":      lang.CONTAINER
            }
        ];
    }

    static factory(dataService) {
        return new InventoryMasterService(dataService);
    }
}

InventoryMasterService.factory.$inject = ['dataService'];
export default InventoryMasterService;
