// LINT_TAG 75EE2AB7DE818A6092DD8733241F32AE22E67049088372A825AF4B5A6E81A9D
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