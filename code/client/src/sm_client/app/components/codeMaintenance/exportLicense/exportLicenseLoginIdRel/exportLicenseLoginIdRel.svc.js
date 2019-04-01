// LINT_TAG B8702F524DE73C22F1C3C33AF6CA1C2F916A2FC965C0E781A14C13A6DC29C28A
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
