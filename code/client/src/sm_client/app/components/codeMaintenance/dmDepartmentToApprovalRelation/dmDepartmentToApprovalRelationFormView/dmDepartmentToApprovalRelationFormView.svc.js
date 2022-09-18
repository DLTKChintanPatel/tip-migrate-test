// LINT_TAG 9885111C3DE64CF8805DBE2A2CD30026A6D3171C2FF3361A4D951D53B9B9DCE8
'use strict';
import $log from 'hlog';

class dmDepartmentToApprovalRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getDmDeptToApprovalGroupRelationList(params) {
        return this.dataService.getGDepartmentToApprovalList(params).then(result => result.data);
    }

    deleteGDeptToApprovalRecord(params) {
        return this.dataService.deleteGDeptToApprovalRecord(params).then(result => result.data);
    }

    saveOrUpdateRecord(params) {
        return this.dataService.updateGDepartmentToApprovalList(params).then(result => result.data);
    }

    getListGridColumns (lang, context) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.PERSONAPPROVAL_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption":   lang.ASSIGNMENT_ORDER,
            },
            {
                "alignment":          'center',
                "dataField":          'approvals',
                "caption":            lang.APPROVAL,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellValue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellValue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang.NOTIFICATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellValue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellValue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang.REVISED_DATE,
                "allowEditing": false,
                "dataType":     'date'
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'origBusinessUnit',
            //     "caption":      lang.ORIGINATING_BUSINESS_UNIT,
            //     "allowEditing": false,
            // },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new dmDepartmentToApprovalRelationFormViewService(dataService);
    }
}

dmDepartmentToApprovalRelationFormViewService.factory.$inject = [ 'dataService' ];
export default dmDepartmentToApprovalRelationFormViewService;