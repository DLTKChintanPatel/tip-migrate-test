// LINT_TAG F958093AE28BE9BB28F0AD77604E4E989C088CE25A4B569DDD10ED4359D82B76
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