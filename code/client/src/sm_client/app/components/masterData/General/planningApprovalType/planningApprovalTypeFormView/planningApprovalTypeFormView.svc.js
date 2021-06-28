// LINT_TAG D0E808F1F1CB75DDCE89FC1CB4B73588C7221522684A50FD0EA37060853264E6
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
                "alignment":     'center',
                "dataField":     'asmntOrder',
                "caption":       lang.ASSIGN_ORDER,
                'dataType':      'number',
                "allowEditing":  true,
                "editorOptions": {
                    "min": -9999999999,
                    "max": 9999999999
                }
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
                "allowEditing": false,
                "cssClass":     'readonly',
                'dataType':     'datetime'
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
