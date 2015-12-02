'use strict';
import $log from 'hlog';

class NccreateController {
	constructor($log) {
		$log.debug("NavToShowHeader");
		$log.debug("NccreateController::constructor");
		this.name = 'nccreate';
		this.ncNumber = 'PD12345';
		this.ncQuantity = 10;
		this.ncStatus = "NEW";
		this.assignedTo = "DP1234";
		this.summary = "W/O: 123456 Operation: IRD Step Order : 20 Part Number: GE 1234";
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

		this.letterCurrent="A";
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
		this.componentSerialNumber ="";
		this.referenceDesignator = ""; 
	}

}


export default NccreateController;
