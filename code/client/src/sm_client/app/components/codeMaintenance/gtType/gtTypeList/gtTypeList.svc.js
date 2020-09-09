// LINT_TAG FC257571470CBD1312AE9ACD6081D1FED902D910E00290405DDC70A638E2E2D9
'use strict';
import $log from 'hlog';

class gtTypeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getGTTypeList (request) {
        return this.dataService.getGTTypeList( request ).then( result => result.data );
    }

    getGTTypeListGridColumns (lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.GT_TYPE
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
                "dataField": 'maintScreen',
                "caption":   lang.MAINTENANCE_SCREEN
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.ACTIVE_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.ACTIVE_INVENTORY_CONSUMABLE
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
                "dataField": 'lockNextCalDate',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE
            },
            // Can not finds requirements for the field
            // {
            //     "alignment": 'center',
            //     "dataField": 'lockCalDueRslt',
            //     "caption":   lang.DATE_CALIBRATION_EDITED
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'dfltNumInvTrans ',
            //     "caption":   lang.DFLT_NUM_INV_TRANS
            // },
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
                "dataField": 'poValidate',
                "caption":   lang.VERIFY_QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'defaultStockRoom',
                "caption":   lang.DEFAULT_STOCK_ROOM
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'allowModDtTaken',
            //     "caption":   lang.DATE_REVISED
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'allowModDtTaken',
            //     "caption":   lang.REVISED_BY
            // },
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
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
        return new gtTypeListService(dataService);
    }
}

gtTypeListService.factory.$inject = [ 'dataService' ];
export default gtTypeListService;