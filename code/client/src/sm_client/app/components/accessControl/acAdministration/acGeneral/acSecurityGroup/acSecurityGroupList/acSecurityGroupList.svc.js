// LINT_TAG 1CADFCD51BDE2E8561F940246F8E277EF74FE9DFA8C9C292A4CDADA0B1227947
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
                dataField: '',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: '',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: '',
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