// LINT_TAG 7D8D04210DA5D41021070589A2F51A2E70A81099954FCDB0BEB648E50D110C7F
'use strict';
import $log from 'hlog';

class procedureToCommonRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "caption":      lang.COMMON_CALIBRATION_PM_CRITERIA,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang.DISPLAY_ORDER,
                "allowEditing": true,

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
        return new procedureToCommonRelationFormViewService(dataService);
    }
}

procedureToCommonRelationFormViewService.factory.$inject = [ 'dataService' ];
export default procedureToCommonRelationFormViewService;