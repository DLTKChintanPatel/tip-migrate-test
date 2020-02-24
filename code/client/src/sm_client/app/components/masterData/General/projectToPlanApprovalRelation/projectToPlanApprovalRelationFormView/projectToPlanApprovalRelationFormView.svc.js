'use strict';

class ProjectToPlanApprovalRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getContractProjectList(params) {
        return this.dataService.getContractProjectList(params).then(result => result.data);
    }

    getGdProjectToLoginList(params) {
        return this.dataService.getGdProjectToLoginList(params).then(result => result.data);
    }

    saveUpdateGdProjectToLogin(params) {
        return this.dataService.saveUpdateGdProjectToLogin(params).then(result => result.data);
    }

    deleteGdProjectToLogin(params) {
        return this.dataService.deleteGdProjectToLogin(params).then(result => result.data);
    }

    getGridColumns(lang) {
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
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new ProjectToPlanApprovalRelationFormViewService(dataService);
    }
}

ProjectToPlanApprovalRelationFormViewService.factory.$inject = [ 'dataService' ];

export default ProjectToPlanApprovalRelationFormViewService;