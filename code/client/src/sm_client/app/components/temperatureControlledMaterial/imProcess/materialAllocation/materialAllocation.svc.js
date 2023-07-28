// LINT_TAG 40F795ADF229FC9A3616F09D5A4913FCB5DAD703B1D553FFFFD9D26D5D70A187
'use strict';

class MaterialAllocationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getUpperGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'workingQty',
                "caption":   lang.WORKING_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "caption":   lang.DATE_RELEASED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "caption":   lang.DATE_COMPLETION_SCHEDULED,
                "dataType":  'date'
            }
        ];
        return columns;
    }

    getLowerGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitExpDate',
                "dataType":  'date',
                "caption":   lang.LIFE_LIMIT_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang.REMAINING_ROOM_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'roomTemperatureExpirationDate',
                "dataType":  'datetime',
                "caption":   lang.ROOM_TEMP_EXPIRATION
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'coolerExpirationDate',
                "dataType":  'date',
                "caption":   lang.COOLER_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'remainingCoolerMinutes',
                "caption":   lang.REMAINING_COOLER_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'datetime',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'transactionQuantity',
                "caption":   lang.TRANSACTION_QUANTITY
            },
            {
                "alignment":          'center',
                "dataField":          'suppressMatAllocToHost',
                "caption":            lang.SUPPRESS_MATERIAL_ALLOCATION_TO_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.suppressMatAllocToHost == 'T' || data.suppressMatAllocToHost == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'remRoomMinAtCure',
                "caption":   lang.REMAINING_ROOM_MINUTES_AT_CURE
            }
        ];
        return columns;
    }

    getAllocationStatusList(params) {
        return this.dataService.getAllocationStatusList(params).then(result => result.data);
    }

    getUpperGridDataList(params) {
        return this.dataService.getActiveWorkOrder(params).then(result => result.data);
    }

    getLowerGridDataList(params) {
        return this.dataService.getMaterialAllocationList(params).then(result => result.data);
    }

    getLowerGridDataListByInvItemNumber(params) {
        return this.dataService.getMaterialAllocationListByInvItemNumber(params).then(result => result.data);
    }

    deleteInventoryList(params) {
        return this.dataService.deleteInventoryList(params).then(result => result.data);
    }

    saveData(params) {
        return this.dataService.saveMaterialAllocations(params).then(result => result.data);
    }

    getPnListByInventoryNumber(params) {
        return this.dataService.getPnListByInventoryNumber(params).then(result => result.data);
    }

    validateMatAllocForSingleUseItemNumber(params) {
        return this.dataService.validateMatAllocForSingleUseItemNumber(params).then(result => result.data);
    }

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
    }

    checkWorkOrderAllocationStatus(params) {
        return this.dataService.checkWorkOrderAllocationStatus(params).then(result => result.data);
    }

    getDuplicateInventoryWarningGridConfigColumns(lang) {
        return [ {
            "alignment":    "center",
            "dataField":    "workOrder",
            "caption":      lang.WORK_ORDER,
            "allowEditing": false
        },
        {
            "alignment":    "center",
            "dataField":    "workOrderPartNumber",
            "caption":      lang.WORK_ORDER_PART_NUMBER,
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "inventoryItemPartNumber",
            "caption":      lang.INVENTORY_PART_NUMBER,
            "allowEditing": false,
        }
        ];
    }

    static factory(dataService) {
        return new MaterialAllocationService(dataService);
    }
}

MaterialAllocationService.factory.$inject = [ 'dataService' ];
export default MaterialAllocationService;
