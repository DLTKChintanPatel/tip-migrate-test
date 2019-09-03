// LINT_TAG 12902B65767E02ED46220DD6BD55C7084AC98799B554457194D1FF1DE0AAE13C
'use strict';

class SecurityGroupListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // All the service functions for MenuItemAccess will go here.
    getAllowedModules(params) {
        return this.dataService
            .getAllowedModules(params)
            .then(result => result.data);
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [ {
            "alignment": 'center',
            "dataField": 'securityGroup',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        },
        ];
        return columns;
    }

    getSecurityGroupList(params) {
        return this.dataService.getSecurityGroupList(params).then(result => result.data);
    }

    copyMenuItemAccess(params) {
        return this.dataService.copyMenuItemAccess(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SecurityGroupListService(dataService);
    }
}

SecurityGroupListService.factory.$inject = [ 'dataService' ];
export default SecurityGroupListService;