// LINT_TAG EAEEFA2BEA9E2D634DD7BEF77D33A278B0E0B5E86E895E0DD8EA694FF9225BAA
'use strict';
import $log from 'hlog';

class factoryToDispositionRelationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'shortDesc',
                "caption":      lang.STANDARD_DISP_TEXT,
                "validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value : null,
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
        return new factoryToDispositionRelationResultService(dataService);
    }
}


factoryToDispositionRelationResultService.$inject = ['dataService'];
export default factoryToDispositionRelationResultService;