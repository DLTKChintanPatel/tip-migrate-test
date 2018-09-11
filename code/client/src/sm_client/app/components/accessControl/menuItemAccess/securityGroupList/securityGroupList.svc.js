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
                dataField: 'description',
                caption: lang.DESCRIPTION
            },
        ];
        return columns;
    }

    getSecurityGroupList(){
        let dummyList = [
            {
                securityGroup: 'ADMIN',
                description: 'admin description'
            },
            {
                securityGroup: 'PKK',
                description: 'PKK description'
            }
        ];
        return new Promise((resolve, reject) => {
            resolve(dummyList);
        });
    }

    static factory(dataService) {
        return new SecurityGroupListService(dataService);
    }
}

SecurityGroupListService.factory.$inject = ['dataService'];
export default SecurityGroupListService;