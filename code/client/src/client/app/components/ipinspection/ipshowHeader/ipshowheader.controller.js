'use strict';
import $log from 'hlog';
class IpshowheaderController {
	constructor() {
		this.name = 'ipshowheader';
	}

    onclickTrace(selecteditems){
        $log.debug('Traceability Onclick');
        location.href = '#app/iptraceability';
    }

    onclickIpInsp(selecteditems) {
        $log.debug('IpInspection Onclick');
        location.href = '#app/ipinspectiondetail';
    }
}


export default IpshowheaderController;
