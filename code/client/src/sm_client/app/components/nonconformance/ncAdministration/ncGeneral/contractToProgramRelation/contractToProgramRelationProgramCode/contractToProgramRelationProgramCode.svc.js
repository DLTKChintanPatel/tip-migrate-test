// LINT_TAG 61A6C7267087BBB17983389FB3AA66CA7446EB612362E93783777806385CE701
'use strict';
import $log from 'hlog';

class contractToProgramRelationProgramCodeService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'programCode',
                "caption":      lang.PROGRAM_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'programDesc' ? 'programDesc' : null,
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
        return new contractToProgramRelationProgramCodeService(dataService);
    }
}


contractToProgramRelationProgramCodeService.factory.$inject = ['dataService'];
export default contractToProgramRelationProgramCodeService;