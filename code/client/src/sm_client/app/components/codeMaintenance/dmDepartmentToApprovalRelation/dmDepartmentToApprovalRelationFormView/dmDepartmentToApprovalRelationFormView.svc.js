// LINT_TAG FE639913592E67153380EA7D8CFDFB066E1D27D41F887288C735BF3721484707
'use strict';
import $log from 'hlog';

class dmDepartmentToApprovalRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "caption":      lang.LOGIN_ID_APPROVAL_GROUP,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "caption":      lang.ASSIGNMENT_ORDER,
            },
            {
                "alignment":    'center',
                "dataField":    '',
                "caption":      lang.REVISED_BY,
            },
            {
                "alignment":    'center',
                "dataField":    '',
                "caption":      lang.REVISED_DATE,
            },
            {
                "alignment":    'center',
                "dataField":    '',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
            },
			{
                "alignment":    'center',
                "dataField":    'approvals',
                "caption":      lang.APPROVAL,
                "allowEditing": true,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'notification',
                "caption":      lang.NOTIFICATION,
                "allowEditing": true,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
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