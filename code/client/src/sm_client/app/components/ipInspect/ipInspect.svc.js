// LINT_TAG 16D77A8571BB2B4BB0474547CE339BA2CF4D8D931A6EE13D0783857C0E5AC733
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

    ipCheckSkipLotRecord(params) {
        return this.dataService.ipCheckSkipLotRecord(params).then( result => result.data );
    }

    getProcessCodeByOperationStep(params) {
        return this.dataService.getProcessCodeByOperationStep(params).then( result => result.data );
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpInspectService(dataService);
    }
}

IpInspectService.factory.$inject = [ 'dataService' ];

export default IpInspectService;
