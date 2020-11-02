// LINT_TAG 94D5FDA63F05F4215BCD61CD22FFD49688D0B029C314D31DFB2DB7C439DEB825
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
