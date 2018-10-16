// LINT_TAG 9DB5AC814DBBF92D3321206B1F4432EA67DB2AF911E822965232B11EDAC305C5
'use strict';
import $log from 'hlog';

class acSecurityGroupLoginIdService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'departNum',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'supervisor',
                "caption":      lang.SUPERVISOR,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'inspStampId',
                "caption":      lang.INSPECTION_STAMP,
                "allowEditing": false,
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new acSecurityGroupLoginIdService(dataService);
    }
}

acSecurityGroupLoginIdService.factory.$inject = ['dataService'];
export default acSecurityGroupLoginIdService;