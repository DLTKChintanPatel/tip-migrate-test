'use strict';
import $log from 'hlog';

class NcCreateController {
    constructor($state, $stateParams) {
        $log.info('$stateParams', $stateParams);
        this.name = 'NcCreateController';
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
        $log.info("clickReassign");
        this.$state.go("app.nonconformance.ncreassign");
    }

    clickShowHeader() {
        $log.info("clickShowHeader");
        this.$state.go("app.nonconformance.ncheader");
    }

    clickSave() {
        $log.info("showclickSaveHeader");
        this.$state.go("app.nonconformance.nclist");
    }

    clickProcess() {
        $log.info("clickProcess");
        this.$state.go("app.nonconformance.ncsecuritygrouploginid");
    }

    clickAllocateDeallocate() {
        $log.info("clickAllocateDeallocate");
        this.$state.go("app.nonconformance.ncserialnumbersallocatecreate");
    }

    clickFirst() {
        $log.info("clickFirst");
    }

    clickPrevious() {
        $log.info("clickPrevious");
    }

    clickNext() {
        $log.info("clickNext");
    }

    clickLast() {
        $log.info("clickLast");
    }

    clickAdd() {
        $log.info("clickAdd");
    }

    clickDelete() {
        $log.info("clickDelete");
    }

    clickCancel() {
        $log.info("clickCancel");
    }
}


export default NcCreateController;
