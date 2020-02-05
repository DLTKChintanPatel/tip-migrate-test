// LINT_TAG 13C06F2F389F62EEB92117443B751E1F2A31DB7168B98BC4BC0569EEA23629B
'use strict';
import $log from 'hlog';

class globalProductParametersCompanySetupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, viewOnly ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'name',
                "caption":      lang.MODULE,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'displayKey',
                "caption":            lang.DESCRIPTION,
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return lang[data.displayKey] ? lang[data.displayKey] : data.displayKey;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'enabled',
                "caption":      lang.ENABLED,
                "dataType":     "boolean",
                "allowEditing": !viewOnly
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new globalProductParametersCompanySetupService(dataService);
    }
}

globalProductParametersCompanySetupService.factory.$inject = [ 'dataService' ];
export default globalProductParametersCompanySetupService;