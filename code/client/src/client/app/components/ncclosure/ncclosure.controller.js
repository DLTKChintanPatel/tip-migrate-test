'use strict';
import $log from 'hlog';

class NcclosureController {
	constructor() {
		this.name = 'ncclosure';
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
