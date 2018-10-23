// LINT_TAG 4A82EE662F9DE5A322AA37990B36E16C17663B633C26726FA9EB1F8E9145C5CB
'use strict';
import $log from 'hlog';

class contractToLocationRelationLocationCodeService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'locateCode',
                "caption":      lang.LOCATION_CODE,
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'locateCodeDesc' ? 'locateCodeDesc' : null,
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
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
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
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

    static factory (dataService) {
        return new contractToLocationRelationLocationCodeService(dataService);
    }
}


contractToLocationRelationLocationCodeService.factory.$inject = ['dataService'];
export default contractToLocationRelationLocationCodeService;