// LINT_TAG 1D3FA2A4341F06F6960010983EE086DDD2157130F148E34C505556603CA821B7
'use strict';

class SecurityGroupListService {
    constructor(dataService) {
        this.dataService = dataService;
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