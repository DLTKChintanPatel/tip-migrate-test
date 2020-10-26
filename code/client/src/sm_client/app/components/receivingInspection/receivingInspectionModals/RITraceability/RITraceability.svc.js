// LINT_TAG 70F33F4F190EE47E9F6708B740BEF6A0D157E1A6172B9044ACDEDE021931C7DB
'use strict';

class RITraceabilityService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAllColumns(lang) {
        return [
            {
                "alignment":    "center",
                "dataField":    "beginningSn",
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":     "center",
                "dataField":     "lotCode",
                "caption":       lang.LOT_CODE,
                "allowEditing":  true,
                "customizeText": function (cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "shelfLifeExpire",
                "dataType":     "date",
                "caption":      lang.SHELF_LIFE_EXPIRATION,
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    "qtySn",
                "caption":      lang.QUANTITY,
                "dataType":     "number",
                "allowEditing": true
            },
            {
                "alignment":     "center",
                "dataField":     "dateCode",
                "caption":       lang.DATE_CODE,
                "allowEditing":  true,
                "customizeText": function (cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "heatCode",
                "caption":       lang.HEAT_CODE,
                "allowEditing":  true,
                "customizeText": function (cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "manufacturer",
                "caption":      lang.MANUFACTURER,
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    "manufacturerDesc",
                "caption":      lang.MANUFACTURER_DESCRIPTION,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    "traceCode",
                "caption":      lang.TRACE_CODE,
                "allowEditing": false
            },
            {
                "alignment":     "center",
                "dataField":     "inventoryItemNumber",
                "caption":       lang.INVENTORY_ITEM_NUMBER,
                "allowEditing":  true,
                "customizeText": function (cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "systemLot",
                "caption":      lang.SYSTEM_LOT,
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    "inventoryItemNumber",
                "caption":      lang.INVENTORY_ITEM_NUMBER,
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    "hostOrderNumber",
                "caption":      lang.HOST_ORDER_NUMBER,
                "allowEditing": false
            },
        ];
    }

    static factory(dataService) {
        return new RITraceabilityService(dataService);
    }
}

RITraceabilityService.factory.$inject = [ 'dataService' ];
export default RITraceabilityService;
