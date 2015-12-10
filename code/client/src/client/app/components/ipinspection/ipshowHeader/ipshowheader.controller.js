'use strict';
import $log from 'hlog';
class IpshowheaderController {
	constructor() {
		this.name = 'ipshowheader';
	}

    onclickTrace(selecteditems){
        $log.info('Traceability Onclick');
        location.href = '#app/iptraceability';
    }

    onclickIpInsp(selecteditems) {
        $log.info('IpInspection Onclick');
        location.href = '#app/ipinspectiondetail';
    }
}


export default IpshowheaderController;
