// LINT_TAG 5CB6E1BD2912BFF35570A48D543753935BBE714CCADBFE0FC4BD1FF24E8708F6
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
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "caption":      lang.PERSONAPPROVAL_GROUP,
            },
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "caption":      lang.ASSIGNMENT_ORDER,
            },
			{
                "alignment":    'center',
                "dataField":    'approvals',
                "caption":      lang.APPROVAL,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellValue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellValue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'notification',
                "caption":      lang.NOTIFICATION,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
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
                "dataType" : 'date'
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


dmDepartmentToApprovalRelationFormViewService.factory.$inject = ['dataService'];
export default dmDepartmentToApprovalRelationFormViewService;