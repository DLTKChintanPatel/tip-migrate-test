// LINT_TAG 58CEAEEA14DC3F90EF017C630E0113F5EDC7D0D4AB05BB8F3593814FE6A41E67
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
                allowEditing: false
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