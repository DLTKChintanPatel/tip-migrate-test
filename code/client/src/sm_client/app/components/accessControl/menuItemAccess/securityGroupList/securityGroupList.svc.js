// LINT_TAG 9E7180D92DE42F22AFF45A465C522E9779553443F771AE2864CAC7740937195B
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