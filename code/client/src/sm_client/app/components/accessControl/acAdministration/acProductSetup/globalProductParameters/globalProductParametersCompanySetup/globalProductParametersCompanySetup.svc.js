// LINT_TAG FB57F7C6B364EFC9F279D3049B9B9A38EC5DFF4583E6AB78748B7AEA3E6410EC
'use strict';
import $log from 'hlog';

class globalProductParametersCompanySetupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'name',
                "caption":   lang.MODULE,
                allowEditing: false
            },
            {
                "alignment": 'center',
                "dataField": 'displayKey',
                "caption":   lang.DESCRIPTION,
                allowEditing: false,
                calculateCellValue: (data) => {
                    return lang[data.displayKey] ? lang[data.displayKey] : data.displayKey;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'enabled',
                "caption":   lang.ENABLED,
                dataType:   "boolean",
                allowEditing: true
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new globalProductParametersCompanySetupService(dataService);
    }
}

globalProductParametersCompanySetupService.factory.$inject = ['dataService'];
export default globalProductParametersCompanySetupService;