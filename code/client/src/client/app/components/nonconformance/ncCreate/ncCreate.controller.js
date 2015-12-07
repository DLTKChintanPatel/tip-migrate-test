'use strict';
import $log from 'hlog';

class NcCreateController {
    constructor($log, $state) {
        this.name = 'nccreate';
        this.$log = $log;
        this.$state = $state;

        this.ncNumber = 'PD12345';
        this.ncQuantity = 10;
        this.ncStatus = "NEW";
        this.assignedTo = "DP1234";
        this.summary = "W/O: 123456 Operation: IRD Step Order : 20 Part Number: GE 1234";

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
        this.$state.go("app.nonconformance.ncreassign");
    }

    clickShowHeader() {
        $log.debug("clickShowHeader");
        this.$state.go("app.nonconformance.ncheader");
    }

    clickSave() {
        $log.debug("showclickSaveHeader");
        this.$state.go("app.nonconformance.nclist");
    }

    clickProcess() {
        $log.debug("clickProcess");
        this.$state.go("app.nonconformance.ncsecuritygrouploginid");
    }

    clickAllocateDeallocate() {
        $log.debug("clickAllocateDeallocate");
        this.$state.go("app.nonconformance.ncserialnumbersallocatecreate");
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
