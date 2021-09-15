// LINT_TAG 9D2BB3CB030225CDD01DE66BCB8E2E69CE9B38DD27738C853946C8499E30D8D2
'use strict';

class RiTraceableElementSelectService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTraceableElementSelectColumns(lang) {
        return [
            {
                "alignment":     "center",
                "dataField":     "lotCode",
                "caption":       lang.LOT_CODE,
                "allowEditing":  false,
                "customizeText": (cell) => {
                    return cell.valueText ? cell.valueText.toUpperCase() : null;
                }
            },
            {
                "alignment":     "center",
                "dataField":     "dateCode",
                "caption":       lang.DATE_CODE,
                "allowEditing":  false,
                "customizeText": (cell) => {
                    return cell.valueText ? cell.valueText.toUpperCase() : null;
                }
            },
            {
                "alignment":     "center",
                "dataField":     "heatCode",
                "caption":       lang.HEAT_CODE,
                "allowEditing":  false,
                "customizeText": (cell) => {
                    return cell.valueText ? cell.valueText.toUpperCase() : null;
                }
            },
            {
                "alignment":    "center",
                "dataField":    "qtySn",
                "caption":      lang.QUANTITY,
                "allowEditing": false,
                "dataType":     "number"
            },
            {
                "alignment":    "center",
                "dataField":    "traceCode",
                "allowEditing": false,
                "caption":      lang.TRACE_CODE
            },
            {
                "alignment":    "center",
                "dataField":    "systemLot",
                "allowEditing": false,
                "caption":      lang.SYSTEM_LOT
            }
        ];
    }

    static factory(dataService) {
        return new RiTraceableElementSelectService(dataService);
    }
}

RiTraceableElementSelectService.factory.$inject = [ 'dataService' ];
export default RiTraceableElementSelectService;
