// LINT_TAG 73EE0829F6C713925A410D4EEC962D32CFFE12883FDA1F03C4763AC249D1CA9F
'use strict';
import $log from 'hlog';

class programToNcrApprovalRelationResultService {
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
        return new programToNcrApprovalRelationResultService(dataService);
    }
}


programToNcrApprovalRelationResultService.factory.$inject = ['dataService'];
export default programToNcrApprovalRelationResultService;