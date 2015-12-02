'use strict';
import $log from 'hlog';

class NcclosureController {
    constructor() {
        var vm = this;
        this.name = 'ncclosure';

        vm.ncNumber = 'PD12345';
        vm.ncQuantity = 10;
        vm.ncStatus = "WCL";
        vm.assignedTo = "DP1234";
        vm.letterCurrent = "A";
        vm.letterHighest = "B";
        vm.lhQuantity = "1";
        vm.defectQuantity = "1";
        vm.defectCode = "DAM1";
        vm.defectCodeDescription = "DAMAGE";
        vm.defectLocation = "ASSEMBLY";
        vm.ncDescription = "Blueprint specified characteristic is over high limit";
        vm.componentPart = "";
        vm.componentSerialNumber = "";
        vm.referenceDesignator = "";
        vm.ncChild = "";
        vm.status = "";
        vm.physicalQuantity = "1";
        vm.costOfQuality = "0";
        vm.dispositionCode = "RWK";
        vm.dispositionCauseDescription = "Rework to Description";
        vm.causeCode = "WRK_IN";
        vm.causeDescription = "Work Instructions";
        vm.physicalQuantity = "1";
        vm.dispositionInstructions = "Rework / Repair Disposition Instruction Example";
        vm.closureComments = "Final Closure Comments";



        this.clickReassign = () => {
            $log.debug("clickReassign");
            location.href = '#ncreassign';
        };
        this.clickShowHeader = () => {
            $log.debug("clickShowHeader");
            location.href = '#ncshowheader';
        };
        this.clickSave = () => {
            $log.debug("showclickSaveHeader");
            location.href = '#nclisting';
        };
        this.clickProcess = () => {
            $log.debug("clickProcess");
            location.href = '#ncselectlogin';
        };
        this.clickAllocateDeallocate = () => {
            $log.debug("clickAllocateDeallocate");
            location.href = '#nccreatesn';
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
            location.href = '#nctaskplan';
        };
    }
}


export default NcclosureController;
