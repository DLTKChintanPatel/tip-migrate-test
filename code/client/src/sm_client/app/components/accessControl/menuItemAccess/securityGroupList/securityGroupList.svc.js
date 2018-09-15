// LINT_TAG 76566C1DF51D2DDD3F1845EB394216802B6082736436E7E8D35F337C5A34AF3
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