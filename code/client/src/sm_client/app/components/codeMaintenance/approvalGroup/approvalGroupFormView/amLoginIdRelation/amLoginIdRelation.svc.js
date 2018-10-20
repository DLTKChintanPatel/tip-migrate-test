// LINT_TAG EAF159291081EB87A980ECB3E77D9AC373881AC1E8AB67259B6B21276F73F3C3
'use strict';

class amLoginIdRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID,
                // "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'useAsPrimary',
                "caption":      lang.PRIMARY_AM_EMAIL_RECIPIENT,
                "allowEditing": true,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.useAsPrimary == 'T' || data.useAsPrimary == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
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
