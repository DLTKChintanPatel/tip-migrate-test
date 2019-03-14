// LINT_TAG F12CC70F9E949D4877C6D4B5CEF1BAECCAD95D4DF0B6DF81EEF1AF2F2F47E2D3
'use strict';

class recordToolUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGridColumns(lang) {
        return [
            {
                alignment: 'center',
                dataField: 'toolNumber',
                caption: lang.TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass: 'readonly'
            },
        ];
    }

    static factory(dataService) {
        return new recordToolUsageService(dataService);
    }
}

recordToolUsageService.factory.$inject = ['dataService'];
export default recordToolUsageService;
