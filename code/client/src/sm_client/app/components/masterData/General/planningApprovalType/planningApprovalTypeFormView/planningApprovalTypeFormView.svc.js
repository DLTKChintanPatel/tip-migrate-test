// LINT_TAG D9EC3A08299BC72165C588C2E5FEC02598537B1900E77A34A96EEFF6A384D37F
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
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly',
                "allowEditing": false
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
