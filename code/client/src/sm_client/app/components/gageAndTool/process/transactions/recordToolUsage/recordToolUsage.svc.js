// LINT_TAG C1CA4D4CF8797B55EC49B94F349ECA124A4D3876F70799AA7180D144B6FE13FD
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
