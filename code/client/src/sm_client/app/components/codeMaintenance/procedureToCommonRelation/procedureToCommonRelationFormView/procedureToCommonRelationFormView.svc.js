// LINT_TAG FE639913592E67153380EA7D8CFDFB066E1D27D41F887288C735BF3721484707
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
                "dataField":    'commRefNum',
                "caption":      lang.COMMON_CALIBRATION_PM_CRITERIA,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "caption":      lang.DESCRIPTION,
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


procedureToCommonRelationFormViewService.factory.$inject = ['dataService'];
export default procedureToCommonRelationFormViewService;