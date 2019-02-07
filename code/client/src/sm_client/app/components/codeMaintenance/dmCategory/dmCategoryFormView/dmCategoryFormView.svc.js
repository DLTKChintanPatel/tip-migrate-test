// LINT_TAG DD82CA4BB3DC803345AA0A4CF0D84AE747B87DE6821FD47936B3FD852D8BDC01
'use strict';

class dmCategoryFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmCategoryFormViewService( dataService );
    }

    updateSaveDmCategory(params) {
        return this.dataService
                   .saveDmCategoryData(params)
                   .then(result => result.data);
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

dmCategoryFormViewService.factory.$inject = [ 'dataService' ];
export default dmCategoryFormViewService;
