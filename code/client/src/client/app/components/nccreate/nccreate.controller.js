'use strict';
import $log from 'hlog';

class NccreateController {
	constructor($log) {
		$log.debug("NavToShowHeader");
		$log.debug("NccreateController::constructor");
		this.name = 'nccreate';
		this.ncNumber = 12345;
		this.ncQuantity = 10;
		this.ncStatus = "NEW";
		this.assignedTo = "DP1234";
		this.summary = "W/O: 123456 Operation: IRD Step Order : 20 Part Number: GE 1234"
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
		this.letterHighest = "B"
		this.quantity = 5;
		this.defectQuantity = 5;
		this.defectCodes = [];
		this.defectCode = "DAM1";
		this.defectCodeDescription = "defectCodeDescription";
		this.defectLocations = [];
		this.defectLocation = "ASSEMBLY";
		this.ncDescription = "Example of a Nonconformance Description";
		this.componentPart = "componentPart";
		this.componentSerialNumber ="componentSerialNumber";
		this.referenceDesignator = "referenceDesignator"; 
	}
	
}


export default NccreateController;
