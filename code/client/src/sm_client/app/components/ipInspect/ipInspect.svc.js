// LINT_TAG B0E8473484849AA5FA4A383B92224D89B495CD4F632142E333131F0F5F981C3E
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
