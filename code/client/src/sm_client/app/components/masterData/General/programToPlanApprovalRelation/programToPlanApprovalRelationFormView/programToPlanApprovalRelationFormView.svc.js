// LINT_TAG 42EC5E6ED80E04795CBF0516F19AABC7F3E55B76304C1C34B25FDDF6D0581E71
'use strict';
import $log from 'hlog';

class programToPlanApprovalRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getGdProgramToLoginList(params) {
        return this.dataService.getGdProgramToLoginList(params).then(result => result.data);
    }

    saveUpdateGdProgramToLogin(params) {
        return this.dataService.saveUpdateGdProgramToLogin(params).then(result => result.data);
    }

    deleteGdProgramToLogin(params) {
        return this.dataService.deleteGdProgramToLogin(params).then(result => result.data);
    }

    getGridColumns(lang){
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID,
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass": 'readonly'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new programToPlanApprovalRelationFormViewService(dataService);
    }
}


programToPlanApprovalRelationFormViewService.factory.$inject = ['dataService'];
export default programToPlanApprovalRelationFormViewService;