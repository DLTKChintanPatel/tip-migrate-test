// LINT_TAG 4982211D85CDA6A4CBBAD10F9C979EBDF492C559CD65D99E7768BD6822F7C991
'use strict';

class exportLicenseLoginIdRelService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":          'center',
                "dataField":          'permission',
                "dataType":           'boolean',
                "caption":            lang.PERMISSION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.permission == 'T' || data.permission == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "dataType":           'date',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly',
            }
        ];

        return columns;
    }

    static factory(dataService) {
        return new exportLicenseLoginIdRelService(dataService);
    }
}

exportLicenseLoginIdRelService.factory.$inject = [ 'dataService' ];
export default exportLicenseLoginIdRelService;
