// LINT_TAG 88E7ABEBFC81885E665330A2024E81F60C1DE5B51E7EC633DB96BC4AEA665B04
'use strict';
import $log from 'hlog';

class programToNotificationRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang.FIRST_NAME,
            },
			{
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang.LAST_NAME,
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
        return new programToNotificationRelationFormViewService(dataService);
    }
}


programToNotificationRelationFormViewService.factory.$inject = ['dataService'];
export default programToNotificationRelationFormViewService;