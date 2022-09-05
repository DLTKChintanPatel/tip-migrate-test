// LINT_TAG CFC7D72A5DC903F0DA308986D9476A05F3808C651C357584E156C81E8790C9A6
'use strict';

class inventoryMasterListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        return [
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "dataType":  'string',
                "caption":   lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.STORAGE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poReleaseNum',
                "caption":   lang.PO_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SM_SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateOfInventory',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'receivedBy',
                "caption":   lang.RECEIVED_BY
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
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'mslLevel',
                "caption":   lang.MOISTURE_SENSITIVITY_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'cureType',
                "caption":   lang.CURE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   lang.SHELF_LIFE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationPerformed',
                "caption":   lang.REQUALIFICATIONS_PERFORMED
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationLimit',
                "caption":   lang.REQUALIFICATION_LIMIT
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang.REMAINING_ROOM_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateReceiverCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVER_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'inspectedBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'receiverDisposition',
                "caption":   lang.RECEIVER_DISPOSITION
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNumber',
                "caption":   lang.CERTIFICATE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'msdsNumber',
                "caption":   lang.SDS_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateContainerOpened',
                "dataType":  'date',
                "caption":   lang.DATE_CONTAINER_OPENED
            },
            {
                "alignment": 'center',
                "dataField": 'containerOpened',
                "caption":   lang.CONTAINER_OPENED
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.ORIGINAL_PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeDaysWip',
                "caption":   lang.SHELF_LIFE_WIP
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_TRANSACTION
            },
            {
                "alignment":    'center',
                "dataField":    'statusType',
                "dataType":     'string',
                "caption":      lang.STATUS_TYPE,
                "cellTemplate": function (cellElement, cellInfo) {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxRadioGroup({
                            "items": [ {
                                "text": lang.IN,
                                "id":   'I'
                            }, {
                                "text": lang.OUT,
                                "id":   'O'
                            }, {
                                "text": lang.INVENTORY,
                                "id":   'V'
                            } ],
                            "valueExpr": 'id',
                            "value":     cellInfo.data.statusType === 'IN' ? 'I' : (cellInfo.data.statusType === 'OUT' ? 'O' : 'V'),
                            "layout":    'horizontal',
                            "readOnly":  true,
                        });
                }
            }
        ];
    }

    static factory(dataService, $compile, $scope) {
        return new inventoryMasterListService(dataService, $compile, $scope);
    }
}

inventoryMasterListService.factory.$inject = [ 'dataService' ];
export default inventoryMasterListService;
