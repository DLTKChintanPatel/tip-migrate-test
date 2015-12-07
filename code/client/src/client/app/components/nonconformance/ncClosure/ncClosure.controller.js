'use strict';
import $log from 'hlog';

class NcClosureController {
    constructor($log, $state) {
        this.name = 'ncclosure';
        this.$log = $log;
        this.$state = $state;

        this.ncNumber = 'PD12345';
        this.ncQuantity = 10;
        this.ncStatus = "WCL";
        this.assignedTo = "DP1234";
        this.letterCurrent = "A";
        this.letterHighest = "B";
        this.lhQuantity = "1";
        this.defectQuantity = "1";
        this.defectCode = "DAM1";
        this.defectCodeDescription = "DAMAGE";
        this.defectLocation = "ASSEMBLY";
        this.ncDescription = "Blueprint specified characteristic is over high limit";
        this.componentPart = "";
        this.componentSerialNumber = "";
        this.referenceDesignator = "";
        this.ncChild = "";
        this.status = "";
        this.physicalQuantity = "1";
        this.costOfQuality = "0";
        this.dispositionCode = "RWK";
        this.dispositionCauseDescription = "Rework to Description";
        this.causeCode = "WRK_IN";
        this.causeDescription = "Work Instructions";
        this.physicalQuantity = "1";
        this.dispositionInstructions = "Rework / Repair Disposition Instruction Example";
        this.closureComments = "Final Closure Comments";

        this.clickReassign = () => {
            $log.debug("clickReassign");
            $state.go("app.nonconformance.ncreassign");
        };
        this.clickShowHeader = () => {
            $log.debug("clickShowHeader");
            $state.go("app.nonconformance.ncheader");
        };
        this.clickSave = () => {
            $log.debug("showclickSaveHeader");
            $state.go("app.nonconformance.nclist");
        };
        this.clickProcess = () => {
            $log.debug("clickProcess");
            $state.go("app.nonconformance.ncsecuritygrouploginid");
        };
        this.clickAllocateDeallocate = () => {
            $log.debug("clickAllocateDeallocate");
            $state.go("app.nonconformance.ncserialnumbersallocatecreate");
        };

        this.clickFirst = () => {
            $log.debug("clickFirst");
        };
        this.clickPrevious = () => {
            $log.debug("clickPrevious");
        };
        this.clickNext = () => {
            $log.debug("clickNext");
        };
        this.clickLast = () => {
            $log.debug("clickLast");
        };
        this.clickAdd = () => {
            $log.debug("clickAdd");
        };
        this.clickDelete = () => {
            $log.debug("clickDelete");
        };
        this.clickCancel = () => {
            $log.debug("clickCancel");
        };
        this.clickTaskPlan = () => {
            $log.debug("clickCancel");
            $state.go("app.nonconformance.nctaskplan");
        };
    }
}


export default NcClosureController;
