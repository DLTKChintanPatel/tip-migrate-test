// LINT_TAG 65E4A77E5223308C349B7DC349F16EAF395044E3B534B5E7664C5BA9ABEA3057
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