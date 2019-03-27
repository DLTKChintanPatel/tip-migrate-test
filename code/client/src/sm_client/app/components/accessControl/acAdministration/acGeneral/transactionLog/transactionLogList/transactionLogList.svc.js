// LINT_TAG 79A83DAE47F63B1997044DB28484932B403F48F518A6CEC0090707C97538F1AB
'use strict';
import $log from 'hlog';

class transactionLogListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getTransactionLogListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'transactDate',
                caption: lang.TRANSACT_DATE,
                "dataType" : 'date'
            },
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'userType',
                caption: lang.USER_TYPE
            },
            {
                alignment: 'center',
                dataField: 'transactId',
                caption: lang.TRANSACT_ID
            },
            {
                alignment: 'center',
                dataField: 'operation',
                caption: lang.OPERATION,
                calculateCellValue: function (data) {
                    let cellpos = (data.operation.lastIndexOf("."));
                    let cellvalue = (cellpos > 0) ? data.operation.substring(cellpos+1, data.operation.length): "";
                    return cellvalue;
                }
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
            // // {
            // //     alignment: 'center',
            // //     dataField: 'sourceKey',
            // //     caption: lang.SOURCE_KEY
            // // },
            // {
            //     alignment: 'center',
            //     dataField: 'businessUnit',
            //     caption: lang.BUSINESS_UNIT
            // }
        ];
        return columns;
    }

    static factory (dataService) {
        return new transactionLogListService(dataService);
    }
}

transactionLogListService.factory.$inject = ['dataService'];
export default transactionLogListService;