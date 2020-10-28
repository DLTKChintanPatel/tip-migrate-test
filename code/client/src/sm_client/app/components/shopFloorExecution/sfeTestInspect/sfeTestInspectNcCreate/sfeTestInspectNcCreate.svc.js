// LINT_TAG 913B7810E8B58D2B311B18B55F14920FA7947A4285BBE4AD4D6FB4248CD4D027
'use strict';
import $log from 'hlog';

class sfeTestInspectNcCreateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    createNcFromSi(request) {
        return this.dataService.saveNcIdentification(request).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "caption":      'Serial Number',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    "center",
                "dataField":    'serial'
            },
            {
                "caption":      'Quantity',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    "center",
                "dataField":    'defectQty'
            }, {
                "caption":      'Defect Code',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    "center",
                "dataField":    'defectCode'
            }

        ];
        return columns;
    }

    getNcTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "loginId":      userData.loginId, // rjw: required, users may be restricted access to some types
            "modLinkFrom":  "SN"
        };
        return this.dataService.getNcTypeList(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    static factory(dataService) {
        return new sfeTestInspectNcCreateService(dataService);
    }
}

sfeTestInspectNcCreateService.factory.$inject = [ 'dataService' ];
export default sfeTestInspectNcCreateService;
