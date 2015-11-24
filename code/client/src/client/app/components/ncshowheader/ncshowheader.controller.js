'use strict';
import $log from 'hlog';

class NcshowheaderController {
	constructor() {
		this.name = 'ncshowheader';
	}

	onclickReassign(selecteditems) {
		$log.debug('Reassign Onclick');
		location.href = '#ncreassign';
	};
	onclickSerialNum(selecteditems) {
		$log.debug('Serial Number Onclick');
		location.href = '#ncserialnumbers';
	};
	onclickWorkFlow(selecteditems) {
		$log.debug('Workflow Onclick');
		location.href = '#ncworkflow';
	};
	onclickNonconformance(selecteditems) {
		$log.debug('Nonconformance Onclick');
		location.href = '#ncnonconformance';
	};
}


export default NcshowheaderController;
