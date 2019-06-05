// LINT_TAG 4B841B0F3F9036DBCE4348B27970D3F2ABE4866A30E27EA496C5E9100C29110B
'use strict';

class amLoginIdRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang ) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID,
                // "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'useAsPrimary',
                "caption":            lang.PRIMARY_AM_EMAIL_RECIPIENT,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAsPrimary == 'T' || data.useAsPrimary == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'whoModified',
                "caption":            lang.REVISED_BY,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.whoModified) ? data.whoModified : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.dateModified) ? self.dataService.dateToFrmtDateDetailed(data.dateModified) : null;
                    return cellvalue;
                },
                "dataType": 'date'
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

    static factory ( dataService ) {
        return new amLoginIdRelationService( dataService );
    }
}

amLoginIdRelationService.factory.$inject = [ 'dataService' ];
export default amLoginIdRelationService;
