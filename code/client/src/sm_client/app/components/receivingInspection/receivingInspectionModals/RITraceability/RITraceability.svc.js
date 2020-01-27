// LINT_TAG BF34CBEBAFFD64F1718E7BC1BAF12859AC10197B9F6D7755BBC54C01405BD2BC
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
        ];
    }

    static factory(dataService) {
        return new RITraceabilityService(dataService);
    }
}

RITraceabilityService.factory.$inject = [ 'dataService' ];
export default RITraceabilityService;
