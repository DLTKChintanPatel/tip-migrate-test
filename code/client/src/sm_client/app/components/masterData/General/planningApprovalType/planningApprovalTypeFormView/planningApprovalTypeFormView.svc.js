// LINT_TAG 42EC5E6ED80E04795CBF0516F19AABC7F3E55B76304C1C34B25FDDF6D0581E71
'use strict';
import $log from 'hlog';

class PlanningApprovalTypeFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getApprovalGroupRelationList(params) {
        //TODO
        return this.dataService.getGdProgramToLoginList(params).then(result => result.data);
    }

    saveUpdateApprovalGroup(params) {
        //TODO
        return this.dataService.saveUpdateGdProgramToLogin(params).then(result => result.data);
    }

    deleteApprovalGroup(params) {
        //TODO
        return this.dataService.deleteGdProgramToLogin(params).then(result => result.data);
    }

    saveUpdatePlanningApprovalType(params)
    {
        //TODO
        return this.dataService.saveUpdateProgramCode(params).then(result => result.data);
    }

    getGridColumns(lang){
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.ASSIGN_ORDER,
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang.APPROVAL_GROUP,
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
           
        ];
        return columns;
    }

    static factory (dataService) {
        return new PlanningApprovalTypeFormViewService(dataService);
    }
}


PlanningApprovalTypeFormViewService.factory.$inject = ['dataService'];
export default PlanningApprovalTypeFormViewService;