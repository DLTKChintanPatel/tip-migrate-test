// LINT_TAG D095262C3B216799266099A38B611037493E16823511AC0824D2025124F87F41
'use strict';
import $log from 'hlog';

class acSecurityGroupGtTypeRelService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'gtype',
                "caption":       lang.TOOL_TYPE,
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":     'center',
                "dataField":     'stockRoom',
                "caption":       lang.STOCK_ROOM,
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new acSecurityGroupGtTypeRelService(dataService);
    }
}

acSecurityGroupGtTypeRelService.factory.$inject = [ 'dataService' ];
export default acSecurityGroupGtTypeRelService;