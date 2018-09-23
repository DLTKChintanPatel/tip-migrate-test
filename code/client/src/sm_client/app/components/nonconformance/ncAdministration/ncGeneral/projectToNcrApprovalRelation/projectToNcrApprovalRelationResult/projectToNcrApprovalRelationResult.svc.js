// LINT_TAG E4A55A28EF7068D653364A0ACDB60194C46006ACF77E5F73E0A159CE03F74591
'use strict';
import $log from 'hlog';

class projectToNcrApprovalRelationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID,
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'firstname' ? 'firstname' : null,
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
			{
                "alignment":    'center',
                "dataField":    'lastname' ? 'lastname' : null,
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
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
        return new projectToNcrApprovalRelationResultService(dataService);
    }
}


projectToNcrApprovalRelationResultService.factory.$inject = ['dataService'];
export default projectToNcrApprovalRelationResultService;