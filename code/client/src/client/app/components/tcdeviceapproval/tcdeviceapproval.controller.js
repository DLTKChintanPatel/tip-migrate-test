'use strict';
import $log from 'hlog';

class TcdeviceapprovalController {
	constructor(){
		this.name = 'tcdeviceapproval';
	}
	
		onclickOK(){
			$log.info('onclickOK Onclick');
			location.href = '#iptraceability';
		};
		onclickExceptions(){
			$log.info('onclickExceptions Onclick');
			txtExceptions.value = '*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***';
		};
		onclickApproval(){
			$log.info('onclickApproval Onclick');
			txtExceptions.value = '*** No Exceptions Found. Device Approved ***';
		};
		onclickClear(){
			$log.info('onclickClear Onclick');
			txtExceptions.value = '';
		};
}


export default TcdeviceapprovalController;
