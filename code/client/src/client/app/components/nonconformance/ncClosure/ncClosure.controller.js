'use strict';
import $log from 'hlog';

class NcClosureController {
    constructor($state) {
        this.name = 'ncclosure';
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
            $log.info("clickReassign");
            $state.go("app.nonconformance.ncreassign");
        };
        this.clickShowHeader = () => {
            $log.info("clickShowHeader");
            $state.go("app.nonconformance.ncheader");
        };
        this.clickSave = () => {
            $log.info("showclickSaveHeader");
            $state.go("app.nonconformance.nclist");
        };
        this.clickProcess = () => {
            $log.info("clickProcess");
            $state.go("app.nonconformance.ncsecuritygrouploginid");
        };
        this.clickAllocateDeallocate = () => {
            $log.info("clickAllocateDeallocate");
            $state.go("app.nonconformance.ncserialnumbersallocatecreate");
        };

        this.clickFirst = () => {
            $log.info("clickFirst");
        };
        this.clickPrevious = () => {
            $log.info("clickPrevious");
        };
        this.clickNext = () => {
            $log.info("clickNext");
        };
        this.clickLast = () => {
            $log.info("clickLast");
        };
        this.clickAdd = () => {
            $log.info("clickAdd");
        };
        this.clickDelete = () => {
            $log.info("clickDelete");
        };
        this.clickCancel = () => {
            $log.info("clickCancel");
        };
        this.clickTaskPlan = () => {
            $log.info("clickCancel");
            $state.go("app.nonconformance.nctaskplan", {ncNumber: this.ncNumber, ncStatus: this.ncStatus, dispositionCode: this.dispositionCode, dispositionCauseDescription: this.dispositionCauseDescription, allowEditKeyTaskData: 'T'});
        };
    }
}


export default NcClosureController;
