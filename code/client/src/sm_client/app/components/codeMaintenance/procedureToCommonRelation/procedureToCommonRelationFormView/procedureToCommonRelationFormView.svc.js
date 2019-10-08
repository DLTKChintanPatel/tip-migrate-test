// LINT_TAG D8CAA394F27570D84272C6CD8EC14F8D71B3809476946B3978CA859509394CE2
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
                "dataField":    'critCodeDesc',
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