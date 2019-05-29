// LINT_TAG E573EE9DC95D016DE7EA3ABA2BE72FE99EB3C119F0365E34A4F202F1C358389D
'use strict';

class recordToolUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGridColumns(lang) {
        return [
            {
                "alignment": 'center',
                "dataField": 'toolNumber',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
    }

    static factory(dataService) {
        return new recordToolUsageService(dataService);
    }
}

recordToolUsageService.factory.$inject = [ 'dataService' ];
export default recordToolUsageService;
