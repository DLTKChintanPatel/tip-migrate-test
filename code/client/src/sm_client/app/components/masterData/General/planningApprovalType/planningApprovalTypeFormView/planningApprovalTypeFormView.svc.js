// LINT_TAG 292112851780BAE887345958C5846BE580CABE1A6AD8A7520757E9942E2B472B
'use strict';
import $log from 'hlog';

class PlanningApprovalTypeFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getApprovalGroupRelationList(params) {
        return this.dataService.getGPlanApprovalGroupList(params).then(result => result.data);
    }

    saveUpdateApprovalGroup(params) {
        return this.dataService.saveUpdateGPlanApprovalGroup(params).then(result => result.data);
    }

    deleteApprovalGroup(params) {
        return this.dataService.deleteGPlanApprovalGroup(params).then(result => result.data);
    }

    saveUpdatePlanningApprovalType(params) {
        return this.dataService.saveUpdateGPlanningApprovalType(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "caption":      lang.ASSIGN_ORDER,
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "caption":      lang.APPROVAL_GROUP,
                "allowEditing": true,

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
                "format":       'MM/dd/yyyy hh:mm',
                "allowEditing": false,
                "cssClass":     'readonly',
                'dataType':     'date'
            },

        ];
        return columns;
    }

    static factory (dataService) {
        return new PlanningApprovalTypeFormViewService(dataService);
    }
}

PlanningApprovalTypeFormViewService.factory.$inject = [ 'dataService' ];
export default PlanningApprovalTypeFormViewService;
