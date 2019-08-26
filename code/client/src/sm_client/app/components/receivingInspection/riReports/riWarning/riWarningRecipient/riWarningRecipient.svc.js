// LINT_TAG 2AABAC55E1F0EB03D300F020D22883602EAA101F7A52EE3C5D17EA3818B5E801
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