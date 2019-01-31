// LINT_TAG 7749634B35D686CD07E494FB73F8835131F43BAB1A7C2E14D3D7C6A121BFCF56
'use strict';

class caRiskAssessmentLevelFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new caRiskAssessmentLevelFormViewService( dataService );
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "caption":      lang.LOGIN_ID_APPROVAL_GROUP,
            },
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "caption":      lang.ASSIGNMENT_ORDER,
                "allowEditing": true,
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
        ];
        return columns;
    }
}

caRiskAssessmentLevelFormViewService.factory.$inject = [ 'dataService' ];
export default caRiskAssessmentLevelFormViewService;
