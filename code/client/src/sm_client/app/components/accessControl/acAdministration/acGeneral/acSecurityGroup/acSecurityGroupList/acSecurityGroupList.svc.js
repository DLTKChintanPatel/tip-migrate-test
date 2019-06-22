// LINT_TAG 3F8864553E6D234A277B6F7A8FF14DB71A9420FEAA0758F22F96A1C6CB5B0481
'use strict';
import $log from 'hlog';

class acSecurityGroupListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'itarAllowFindPartForm',
                caption: lang.ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PART_NUMBER_FUNCTION
            },
                        {
                alignment: 'center',
                dataField: '',
                caption: lang.ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PROCESS_CODE_FUNCTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new acSecurityGroupListService(dataService);
    }
}

acSecurityGroupListService.factory.$inject = ['dataService'];
export default acSecurityGroupListService;