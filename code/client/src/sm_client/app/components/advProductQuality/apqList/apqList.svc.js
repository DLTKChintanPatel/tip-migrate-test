// LINT_TAG 898B4D102DD288536CB65CA98CBE833954465DB45B01DCDD56773F607CD9A864

'use strict';

class apqListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getApqData ( data, hideLoadPanel ) {
        //TODO
        // let userData = this.dataService.getUser().getUserData();
        // let request = {
        //     "supplierNumber": userData.restrictSupplier,
        //     "siteCode":       data.siteCode,
        //     "businessUnit":   userData.businessUnit,
        //     "apqsn":           data.apqsn,
        //     "typeRev":        data.typeRev,
        //     "apqType":         data.apqType,
        //     "loginId":        userData.loginId,
        //     "isApqViewOnly":   data.isApqViewOnly
        // };
        // return this.dataService.getApqRecord( request, hideLoadPanel ).then( result => result.data );
    }

    getListGridColumns ( lang ) {
        return [
            {
                "alignment": 'center',
                "dataField": 'apqnumber',
                "dataType":  'string',
                "caption":   lang.APQ_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqStatus',
                "dataType":  'string',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'apqSummary',
                "dataType":  'string',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'apqDateCreat',
                "dataType":  "date",
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'apqInspector',
                "dataType":  'string',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'apqWhoResp',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'apqPn',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'apqPnRev',
                "dataType":  'string',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'apqModelNumber',
                "dataType":  'string',
                "caption":   lang.END_USE_PART_MODEL_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'salesOrderLineNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqSupplier',
                "dataType":  'string',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'apqSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqPo',
                "dataType":  'string',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqLn',
                "dataType":  'number',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'apqDrawNum',
                "dataType":  'string',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqDrawRev',
                "dataType":  'string',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'apqContract',
                "dataType":  'string',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'apqProject',
                "dataType":  'string',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'apqPriority',
                "dataType":  'string',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'apqProgramcode',
                "dataType":  'string',
                "caption":   lang.PROGRAM
            },
            {
                "alignment": 'center',
                "dataField": 'apqPartCriticality',
                "dataType":  'string',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "dataType":  'string',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'apqBuyer',
                "dataType":  'string',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'string',
                "caption":   lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_ESCALATION_LOGINID
            },
            {
                "alignment": 'center',
                "dataField": 'apqRev',
                "dataType":  'number',
                "caption":   lang.APQ_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'apqType',
                "dataType":  'string',
                "caption":   lang.APQ_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "dataType":  'number',
                "caption":   lang.APQ_TYPE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "date",
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
    }

    static factory ( dataService ) {
        return new apqListService( dataService );
    }
}

apqListService.factory.$inject = [ 'dataService' ];
export default apqListService;
