'use strict';
import $log from 'hlog';

class NcCreateController {
    constructor($log) {
        $log.debug("NavToShowHeader");
        $log.debug("NccreateController::constructor");
        this.name = 'nccreate';
        this.ncNumber = 'PD12345';
        this.ncQuantity = 10;
        this.ncStatus = "NEW";
        this.assignedTo = "DP1234";
        this.summary = "W/O: 123456 Operation: IRD Step Order : 20 Part Number: GE 1234";
        location.href = '#nclisting'

        this.letterCurrent = "A";
        this.letterHighest = "B";
        this.quantity = 3;
        this.defectQuantity = 3;
        this.defectCodes = [];
        this.defectCode = "DAM1";
        this.defectCodeDescription = "Damaged section 1";
        this.defectLocations = [];
        this.defectLocation = "ASSEMBLY";
        this.ncDescription = "Example of a Nonconformance Description";
        this.componentPart = "";
        this.componentSerialNumber = "";
        this.referenceDesignator = "";
    }

    clickReassign() {
        $log.debug("clickReassign");
        location.href = '#app/ncreassign';
    }

    clickShowHeader() {
        $log.debug("clickShowHeader");
        location.href = '#app/ncshowheader';
    }

    clickSave() {
        $log.debug("showclickSaveHeader");
        location.href = '#app/nclisting'
    }

    clickProcess() {
        $log.debug("clickProcess");
        location.href = '#app/ncselectlogin';
    }

    clickAllocateDeallocate() {
        $log.debug("clickAllocateDeallocate");
        location.href = '#app/nccreatesn';
    }

    clickFirst() {
        $log.debug("clickFirst");
    }

    clickPrevious() {
        $log.debug("clickPrevious");
    }

    clickNext() {
        $log.debug("clickNext");
    }

    clickLast() {
        $log.debug("clickLast");
    }

    clickAdd() {
        $log.debug("clickAdd");
    }

    clickDelete() {
        $log.debug("clickDelete");
    }

    clickCancel() {
        $log.debug("clickCancel");
    }
}


export default NcCreateController;
