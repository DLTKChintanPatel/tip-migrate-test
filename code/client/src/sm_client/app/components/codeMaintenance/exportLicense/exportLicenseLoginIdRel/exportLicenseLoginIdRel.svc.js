// LINT_TAG F5AECE4A6ECCF6E4ADBE86988BC6A6793C7BFD423DED076BE6DA1CBE73F243D6
'use strict';

class exportLicenseLoginIdRelService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.LOGIN_ID,
                allowEditing: false,
                validationRules: [
                    {
                        type: "required",
                        message: lang.LOGINID_REQUIRED
                    }
                ]
            },
            {
                alignment: 'center',
                dataField: 'firstname',
                caption: lang.FIRST_NAME,
                allowEditing: false,
                cssClass: 'readonly',
            },
            {
                alignment: 'center',
                dataField: 'lastname',
                caption: lang.LAST_NAME,
                allowEditing: false,
                cssClass: 'readonly',
            },
            {
                alignment: 'center',
                dataField: 'permission',
                dataType: 'boolean',
                caption: lang.PERMISSION,
                calculateCellValue: function (data) {
                    let cellvalue = (data.permission == 'T' || data.permission == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? true : false);
                    this.defaultSetCellValue(rowData, newValue);
                },
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION,
                allowEditing: false,
                cssClass: 'readonly',
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: 'date',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                cssClass: 'readonly',
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false,
                cssClass: 'readonly',
            }
        ];

        return columns;
    }

    static factory(dataService) {
        return new exportLicenseLoginIdRelService(dataService);
    }
}

exportLicenseLoginIdRelService.factory.$inject = ['dataService'];
export default exportLicenseLoginIdRelService;
