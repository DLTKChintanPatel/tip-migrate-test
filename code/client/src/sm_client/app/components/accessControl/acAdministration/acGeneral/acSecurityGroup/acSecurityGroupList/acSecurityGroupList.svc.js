// LINT_TAG E810E6A4AD0D4573BE903CC2592AAF45E62C96EF7A9D00B4018445842F919ED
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