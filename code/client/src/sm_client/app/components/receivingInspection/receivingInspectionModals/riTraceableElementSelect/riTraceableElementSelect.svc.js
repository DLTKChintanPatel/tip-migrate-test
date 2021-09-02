// LINT_TAG EE6D62DDF2C244E7EB5B26AB1156921A168B68E43B1E5A3A52FE0AEE0C9885DE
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
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "dateCode",
                "caption":       lang.DATE_CODE,
                "allowEditing":  false,
                "customizeText": (cell) => {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "heatCode",
                "caption":       lang.HEAT_CODE,
                "allowEditing":  false,
                "customizeText": (cell) => {
                    return cell.valueText.toUpperCase();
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
