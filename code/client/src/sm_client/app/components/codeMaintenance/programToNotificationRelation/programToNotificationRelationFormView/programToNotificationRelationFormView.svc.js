// LINT_TAG F0ADAB49749B64B6C64E88816FB54E689E7E0CA050C15AE126E31D42B794BA1E
'use strict';
import $log from 'hlog';

class programToNotificationRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang) {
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
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang.LAST_NAME,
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
        return new programToNotificationRelationFormViewService(dataService);
    }
}

programToNotificationRelationFormViewService.factory.$inject = [ 'dataService' ];
export default programToNotificationRelationFormViewService;