// LINT_TAG AB4EE9D80ED3F5C843FECDF154C0BF2840FA4BB9A72753A4537C9F881E69AAF4
'use strict';

class InventoryMasterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCopyGeneratorGridListGridColumns(lang) {
        return [
            {
                "alignment":    'center',
                "dataField":    'recordNumber',
                "allowEditing": false,
                "caption":      lang.NEW_RECORD_COUNT,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'initialContainerQty',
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
