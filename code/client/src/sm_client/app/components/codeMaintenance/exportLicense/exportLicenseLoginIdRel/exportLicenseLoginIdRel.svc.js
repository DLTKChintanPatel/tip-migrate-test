// LINT_TAG 6177E8E14CD82C2153BD1DEA86F548CA4875E89F870B3A4F4AA98ED6B1FA671B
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
                dataField: 'firstName',
                caption: lang.FIRST_NAME,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'lastName',
                caption: lang.LAST_NAME,
                allowEditing: false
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
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dateType: 'date',
                caption: lang.DATE_REVISED,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false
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
