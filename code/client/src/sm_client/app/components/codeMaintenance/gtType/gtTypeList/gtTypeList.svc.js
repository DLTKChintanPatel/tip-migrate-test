// LINT_TAG 7D78B9C51D9A894989B712AB4C776A8180931855A4EE318DEB4EBED35734AACE
'use strict';
import $log from 'hlog';

class gtTypeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getGTTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            //"businessUnit": userData.businessUnit
            "businessUnit": "ORA"
        };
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
            {
                "alignment": 'center',
                "dataField": 'lockCalDueRslt',
                "caption":   lang.DATE_CALIBRATION_EDITED
            },
            {
                "alignment": 'center',
                "dataField": 'dfltNumInvTrans ',
                "caption":   lang.DATE_NUM_INT_TRANS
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
                "caption":   lang.CALIBRATION_MESSAGE_BEFORE_CHECK_OUT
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
            {
                "alignment": 'center',
                "dataField": 'allowModDtTaken',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'allowModDtTaken',
                "caption":   lang.REVISED_BY
            },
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

gtTypeListService.factory.$inject = ['dataService'];
export default gtTypeListService;