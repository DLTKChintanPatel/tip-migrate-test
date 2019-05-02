// LINT_TAG 1B3C026989719FE05B32DD54C0FF2E741C0520F05C2441F63241B252644135A8
'use strict';

class RIInventoryMasterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIInventoryMasterService(dataService);
    }

    getRiInventoryGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'inventoryItemNumber',
                caption: lang.INVENTORY_ITEM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'container',
                caption: lang.CONTAINER
            },
            {
                alignment: 'center',
                dataField: 'dateOfInventory',
                caption: lang.DATE_OF_INVENTORY
            },
            {
                alignment: 'center',
                dataField: 'receivedBy',
                caption: lang.RECEIVED_BY
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'poLine',
                caption: lang.PO_LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeExpirationDate',
                caption: lang.SHELF_LIFE_EXPIRATION_DATE
            }
        ];
        return columns;
    }
}

RIInventoryMasterService.factory.$inject = ['dataService'];
export default RIInventoryMasterService;
