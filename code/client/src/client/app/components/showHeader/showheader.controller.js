'use strict';
import $log from 'hlog';
class ShowheaderController {
	constructor() {
		this.name = 'showheader';

		this.onclickTrace = (selecteditems) => {
			$log.debug('Traceability Onclick');
			location.href = '#traceability';
		};
		this.onclickIpInsp = (selecteditems) => {
			$log.debug('IpInspection Onclick');
			location.href = '#ipinspectiondetail';
		};
	}
}


export default ShowheaderController;
