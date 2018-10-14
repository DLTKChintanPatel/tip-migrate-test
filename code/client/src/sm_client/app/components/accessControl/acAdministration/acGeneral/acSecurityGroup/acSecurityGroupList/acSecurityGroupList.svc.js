// LINT_TAG 482B432A80539B4BA0E98ACD5D9C812597EDCBEAE82232EA2DB03CA8E2C26D66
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