// LINT_TAG 262AE088FCCE51E43CB7F258FF586769A21EED1DDF5DFE5B3B75EDD870C0F1D8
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
        let columns = [{
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            },
        ];
        return columns;
    }

    getSecurityGroupList(params){
        return this.dataService.getSecurityGroupList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SecurityGroupListService(dataService);
    }
}

SecurityGroupListService.factory.$inject = ['dataService'];
export default SecurityGroupListService;