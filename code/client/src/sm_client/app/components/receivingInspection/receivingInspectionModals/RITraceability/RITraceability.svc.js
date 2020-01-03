// LINT_TAG FA0C6E0610B16C2AFB477D39FE5C37808D2D84973C224FDD14F7E966F3D655E6
'use strict';

class RITraceabilityService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSerializedColumns(lang) {
        return [ {
            "alignment":    "center",
            "dataField":    "beginningSn",
            "caption":      lang.SERIAL_NUMBER,
            "allowEditing": false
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
            "dataField":     "lotCode",
            "caption":       lang.LOT_CODE,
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
            "dataField":    "shelfLifeExpire",
            "dataType":     "date",
            "caption":      lang.SHELF_LIFE_EXPIRATION,
            "allowEditing": true
        },
        {
            "alignment":    "center",
            "dataField":    "qtySn",
            "caption":      lang.QUANTITY,
            "allowEditing": true
        }
        ];
    }

    getNonSerialColumns(lang) {
        return [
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
                "dataField":     "lotCode",
                "caption":       lang.LOT_CODE,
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
                "dataField":    "shelfLifeExpire",
                "dataType":     "date",
                "caption":      lang.SHELF_LIFE_EXPIRATION,
                "allowEditing": true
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
                "dataField":    "qtySn",
                "caption":      lang.QUANTITY,
                "allowEditing": true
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
        ];
    }

    getAllColumns(lang) {
        return [
            {
                "alignment":    "center",
                "dataField":    "beginningSn",
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            }, {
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
                "dataField":     "lotCode",
                "caption":       lang.LOT_CODE,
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
                "dataField":    "shelfLifeExpire",
                "dataType":     "date",
                "caption":      lang.SHELF_LIFE_EXPIRATION,
                "allowEditing": true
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
                "dataField":    "qtySn",
                "caption":      lang.QUANTITY,
                "allowEditing": true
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
        ];
    }

    static factory(dataService) {
        return new RITraceabilityService(dataService);
    }
}

RITraceabilityService.factory.$inject = [ 'dataService' ];
export default RITraceabilityService;
