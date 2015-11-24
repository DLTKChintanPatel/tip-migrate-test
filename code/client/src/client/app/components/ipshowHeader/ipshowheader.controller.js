'use strict';
import $log from 'hlog';
class IpshowheaderController {
	constructor() {
		this.name = 'ipshowheader';

		this.onclickTrace = (selecteditems) => {
			$log.debug('Traceability Onclick');
			location.href = '#iptraceability';
		};
		this.onclickIpInsp = (selecteditems) => {
			$log.debug('IpInspection Onclick');
			location.href = '#ipinspectiondetail';
		};
	}
}


export default IpshowheaderController;
