// LINT_TAG 999CE0B868A6D8FAD3F5E9B36D1DD6E084E0B55EB1F4F4FA764649D5B4A5A082
'use strict';

class RiWarningRecipientService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "allowEditing": false,
                "caption":      lang.FIRST_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "allowEditing": false,
                "caption":      lang.LAST_NAME
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new RiWarningRecipientService(dataService);
    }
}

RiWarningRecipientService.factory.$inject = [ 'dataService' ];
export default RiWarningRecipientService;