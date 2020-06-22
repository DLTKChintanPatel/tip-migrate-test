// LINT_TAG 6A3577F83250B0F760D899323269F5BF5A3D7132C9717B7935A0E2973041FBDD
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

    findWorkOrderOperationStepsList(params) {
        return this.dataService.findWorkOrderOperationStepsList(params).then( result => result.data );
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpInspectService(dataService);
    }
}

IpInspectService.factory.$inject = [ 'dataService' ];

export default IpInspectService;
