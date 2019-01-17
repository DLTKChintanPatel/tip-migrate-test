// LINT_TAG 7810F85C68BA41EBDD83E81D631F23D074B431D3E31D9D7D3C6EACE975D5BB4D
'use strict';

class caCategoryFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new caCategoryFormViewService( dataService );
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

caCategoryFormViewService.factory.$inject = [ 'dataService' ];
export default caCategoryFormViewService;
