// LINT_TAG BBC1EF942A4E95986B731BFB7A0C09F3BACB161B843E6F94857A918FBA74DA74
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
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new procedureToCommonRelationFormViewService(dataService);
    }
}

procedureToCommonRelationFormViewService.factory.$inject = [ 'dataService' ];
export default procedureToCommonRelationFormViewService;