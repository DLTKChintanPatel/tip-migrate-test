// LINT_TAG F0A74B54291E531E4AF2890A9DD493BFF20E4504C3D733F228844EE9918CF529
'use strict';
import $log from 'hlog';

class transactionLogListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getTransactionLogListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'connectionIp',
                "caption":   lang.REMOTE_IP
            },
            {
                "alignment": 'center',
                "dataField": 'transactDate',
                "caption":   lang.TRANSACT_DATE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'vNumber',
                "caption":   lang.TRANSACTION_VENDOR
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'moduleType',
                "caption":   lang.MODULE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'sequenceNumber',
                "caption":   lang.SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'eventType',
                "caption":   lang.EVENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'form',
                "caption":   lang.FORM
            },
            {
                "alignment": 'center',
                "dataField": 'filename',
                "caption":   lang.FILENAME
            },
            {
                "alignment": 'center',
                "dataField": 'yearMonth',
                "caption":   lang.YEAR_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'atSn',
                "caption":   lang.AT_SN
            },
            {
                "alignment": 'center',
                "dataField": 'attachmentGrp',
                "caption":   lang.ATTACH_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'proprietary',
                "caption":   lang.PROPRIETARY
            },
            {
                "alignment": 'center',
                "dataField": 'exportLicense',
                "caption":   lang.EXPORT_LICENSE
            },
            {
                "alignment": 'center',
                "dataField": 'exportDateValid',
                "caption":   lang.LICENSE_VALID_UNTIL
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUs',
                "caption":   lang.EXPORT_CLASSIFICATION_US
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUk',
                "caption":   lang.EXPORT_CLASSIFICATION_UK
            },
            {
                "alignment": 'center',
                "dataField": 'userType',
                "caption":   lang.USER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'transactId',
                "caption":   lang.TRANSACT_ID
            },
            {
                "alignment":          'center',
                "dataField":          'operation',
                "caption":            lang.OPERATION,
                "calculateCellValue": function (data) {
                    let cellpos = (data.operation.lastIndexOf("."));
                    let cellvalue = (cellpos > 0) ? data.operation.substring(cellpos + 1, data.operation.length) : "";
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'request',
                "caption":   lang.REQUEST
            },
            {
                "alignment": 'center',
                "dataField": 'response',
                "caption":   lang.RESPONSE
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new transactionLogListService(dataService);
    }
}

transactionLogListService.factory.$inject = [ 'dataService' ];
export default transactionLogListService;