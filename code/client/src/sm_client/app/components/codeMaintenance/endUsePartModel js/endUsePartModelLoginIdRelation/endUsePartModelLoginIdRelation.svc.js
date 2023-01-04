// LINT_TAG D751756F3843E055370FE4F27BE00521646EDC0553B008DA346D5995843B99A
'use strict';
import $log from 'hlog';

class EndUsePartModelLoginIdRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getEndUsePartModelLoginIdRelationList(params) {
        return this.dataService.getEndUsePartModelLoginIdRelationList(params).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    saveEndUsePartModelLoginIdRelation(params) {
        return this.dataService.saveEndUsePartModelLoginIdRelation(params).then(result => result.data);
    }

    getEndUsePartModelLoginIdRelationGridColumns(lang) {
        let columns = [
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID
            },
            {
                "alignment":          'center',
                "dataField":          'emailRecipient',
                "dataType":           "boolean",
                "allowEditing":       true,
                "caption":            lang.EMAIL_ADDRESS,
                "calculateCellValue": function (data) {
                    let cellvalue = data.emailRecipient == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'phoneNumber',
                "caption":      lang.TELEPHONE_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'departmentNumber',
                "caption":      lang.DEPARTMENT_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'title',
                "caption":      lang.TITLE_OCCUPATION,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new EndUsePartModelLoginIdRelationService(dataService);
    }
}

EndUsePartModelLoginIdRelationService.factory.$inject = ['dataService'];
export default EndUsePartModelLoginIdRelationService;

			
