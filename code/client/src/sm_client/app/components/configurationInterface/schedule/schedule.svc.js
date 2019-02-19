// LINT_TAG 3F8864553E6D234A277B6F7A8FF14DB71A9420FEAA0758F22F96A1C6CB5B0481
'use strict';
import $log from 'hlog';

class transactionLogListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'transactId',
                caption: lang.TRANSACT_ID
            },
            {
                alignment: 'center',
                dataField: 'request',
                caption: lang.REQUEST
            },
                        {
                alignment: 'center',
                dataField: 'response',
                caption: lang.RESPONSE
            },
            {
                alignment: 'center',
                dataField: 'operation',
                caption: lang.OPERATION
            },
            {
                alignment: 'center',
                dataField: 'userType',
                caption: lang.USER_TYPE
            },
            {
                alignment: 'center',
                dataField: 'sourceKey',
                caption: lang.SOURCE_KEY
            },
            {
                alignment: 'center',
                dataField: 'transactDate',
                caption: lang.TRANSACT_DATE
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
        return new transactionLogListService(dataService);
    }
}

transactionLogListService.factory.$inject = ['dataService'];
export default transactionLogListService;