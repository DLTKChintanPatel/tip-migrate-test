// LINT_TAG 2A94DEF2555764B7D40882F60D275B623D1FBC181AA18C67652333F2FBEC64C8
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