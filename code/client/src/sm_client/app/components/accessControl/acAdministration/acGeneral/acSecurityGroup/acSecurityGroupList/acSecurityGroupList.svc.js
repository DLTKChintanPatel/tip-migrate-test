// LINT_TAG 8956AC14C538BDCF9235EFF6CCFC6583D381FE71679EE4615952BF218016DD40
'use strict';
import $log from 'hlog';

class acSecurityGroupListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'securityGroup',
                "caption":   lang.SECURITY_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'securityDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'itarAllowFindPartForm',
                "caption":   lang.ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PART_NUMBER_FUNCTION
            },
            {
                "alignment": 'center',
                "dataField": 'itarAllowFindProcessForm',
                "caption":   lang.ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PROCESS_CODE_FUNCTION
            },
            {
                "alignment": 'center',
                "dataField": 'denyAppAccess',
                "caption":   lang.DO_NOT_ALLOW_APP_ACCESS 
            },
            {
                "alignment": 'center',
                "dataField": 'licForViewOnlyAccess',
                "caption":   lang.LICENSED_FOR_VIEW_ONLY_ACCESS
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new acSecurityGroupListService(dataService);
    }
}

acSecurityGroupListService.factory.$inject = [ 'dataService' ];
export default acSecurityGroupListService;