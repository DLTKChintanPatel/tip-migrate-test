// LINT_TAG FE639913592E67153380EA7D8CFDFB066E1D27D41F887288C735BF3721484707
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
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
            },
			{
                "alignment":    'center',
                "dataField":    'lastName',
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