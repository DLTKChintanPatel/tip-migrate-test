// LINT_TAG 9C83801C2D853223FE9D97B6B77E748604F58E095DDE7C59A46FD17745598A66
'use strict';
import $log from 'hlog';

class gtTypeHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    gtTypeHistoryList(request){
        return this.dataService.gtTypeHistoryList(request).then(result => result.data);
    }

    getGTTypeHistoryListGridColumns( lang ){
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.TOOL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "caption":   lang.REVISION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'maintScreen',
                "caption":   lang.MAINTENANCE_SCREEN
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typePurchPopup',
                "caption":   lang.ACTIVATE_CALIBRATION /* modify datafield*/
            },
           
            {
                "alignment": 'center',
                "dataField": 'locValidate',
                "caption":   lang.LOCATION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'categoryValidate',
                "caption":   lang.CATEGORY_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'repairValidate',
                "caption":   lang.REPAIR_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'employeeValidate',
                "caption":   lang.EMPLOYEE_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'typeQeAppr',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'lockNextCalDate',
                "caption":   lang.DATE_CALIBRATION_EDITED
            },
            {
                "alignment": 'center',
                "dataField": 'dfltNumInvTrans',
                "caption":   lang.DFLT_NUM_INV_TRANS
            },
            {
                "alignment": 'center',
                "dataField": 'calLabelPrint',
                "caption":   lang.CALIBRATION_LABEL_COMMAND
            },
            {
                "alignment": 'center',
                "dataField": 'usingNcTrace',
                "caption":   lang.NC_USAGE
            },
            {
                "alignment": 'center',
                "dataField": 'calDueOnCkIn',
                "caption":   lang.CALIBRATION_MESSAGE_BEFORE_CHECK_IN
            },
            {
                "alignment": 'center',
                "dataField": 'calDueBfCkOut',
                "caption":   lang.CALIBRATION_MESSAGE_BEFORE_CHECK_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'dfltNumDysCkO',
                "caption":   lang.NO_OF_DAYS_CHECK_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'woValidate',
                "caption":   lang.WORK_ORDER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'editCalEmployee',
                "caption":   lang.EDIT_CAL_EMPLOYEE
            },
            
            {
                "alignment": 'center',
                "dataField": 'supValidate',
                "caption":   lang.SUPPLIER_VALIDATION
            },
           
            {
                "alignment": 'center',
                "dataField": 'poValidate',
                "caption":   lang.PO_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'reqPassFail', /* modify datafield*/
                "caption":   lang.VERIFY_QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'defaultStockRoom',
                "caption":   lang.DEFAULT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'allowModDtTaken',
                "caption":   lang.ALW_MOD_CAL_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'projectValidate', /* modify datafield*/
                "caption":   lang.ALW_MOD_CAL_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'calStdValidate',
                "caption":   lang.CALIBRATION_DATE_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'snValidate', /* modify datafield*/
                "caption":   lang.CERTIFICATION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'sendWarnDirectToEscid',
                "caption":   lang.SEND_WARNING_EMAIL_DIRECTLY_TO_THE_ESCALATION_ID_IF_THERE_IS_NO_WARN_USER_SETUP
            },
            {
                "alignment": 'center',
                "dataField": 'lockProjectFld',
                "caption":   lang.CALIB_FAILED_MSG_BEFORE_CHECK_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'lockContractFld',
                "caption":   lang.CALIB_FAILED_MSG_BEFORE_SUP_CHECK_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'lockPriorityFld',
                "caption":   lang.CALIB_FAILED_MSG_BEFORE_TRANSFER_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'lockDateCreFld',
                "caption":   lang.ALLOW_RECORD_TOOL_USE_IF_A_FAILED
            },
            {
                "alignment": 'center',
                "dataField": 'lockBuyerFld',
                "caption":   lang.PROJECT_VALIDATION
            },
            
            {
                "alignment": 'center',
                "dataField": 'contractValidate',
                "caption":   lang.CONTRACT_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockPnFldGen',
                "caption":   lang.ALLOW_EDIT_OF_PROJECT
            },
           
            {
                "alignment": 'center',
                "dataField": 'alwVdFromPre',
                "caption":   lang.ALLOW_EDIT_OF_CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromSpr',
                "caption":   lang.USE_PROJECT_TO_PROGRAM_CODE_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromCca',
                "caption":   lang.CC_PRIMARY_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromDis',
                "caption":   lang.CC_SECONDARY_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromApp',
                "caption":   lang.CC_ALTER_LOCATION_CONTACT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new gtTypeHistoryService(dataService);
    }
}

gtTypeHistoryService.factory.$inject = ['dataService'];
export default gtTypeHistoryService;
