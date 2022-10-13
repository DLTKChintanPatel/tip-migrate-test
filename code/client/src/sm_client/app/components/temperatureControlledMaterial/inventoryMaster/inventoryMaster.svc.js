// LINT_TAG 9ED0EF8F438FB688DDCF47AED4BB3F1427DFCD3B6EC7AAD33F80C0218FAB90CB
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

InventoryMasterService.factory.$inject = [ 'dataService' ];
export default InventoryMasterService;
