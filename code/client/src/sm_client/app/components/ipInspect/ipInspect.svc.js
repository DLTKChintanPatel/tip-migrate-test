// LINT_TAG 503ED4E06A85F58E52EF696C9302927C6ADFC68C2DBF2A71A52861D8847E0A41
'use strict';

class IpInspectService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteIpRecord(params) {
        return this.dataService.deleteIpRecord(params).then(result => result.data);
    }

    getModifyKeyDataColumns(lang) {
        return [ {
            "alignment":    "center",
            "dataField":    "serialNum",
            "caption":      lang.SERIAL_NUMBER,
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
        }
        ];
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpInspectService(dataService);
    }
}

IpInspectService.factory.$inject = [ 'dataService' ];

export default IpInspectService;
