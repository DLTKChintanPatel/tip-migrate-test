// LINT_TAG EBE5C77A15B1F3162C19816CE64E6947B080E6F13E9B91971AF298EFE0A71DD7
'use strict';
import $log from 'hlog';

class acSecurityGroupApprovalRelService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupApprovalRelGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: '',
                caption: lang.APPROVAL_GROUP
            },
            {
                alignment: 'center',
                dataField: '',
                caption: lang.DESCRIPTION
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new acSecurityGroupApprovalRelService(dataService);
    }
}

acSecurityGroupApprovalRelService.factory.$inject = ['dataService'];
export default acSecurityGroupApprovalRelService;