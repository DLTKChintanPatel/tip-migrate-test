'use strict';
import $log from 'hlog';

class TcDeviceApprovalController {
    constructor(){
        this.name = 'tcdeviceapproval';
		
        this.exceptionTxt = '';
    }
	
    onclickOK(){
        $log.info('onclickOK Onclick');
        location.href = '';
    };
    onclickExceptions(){
        $log.info('onclickExceptions Onclick');
        this.exceptionTxt = '*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***';
    };
    onclickApproval(){
        $log.info('onclickApproval Onclick');
        this.exceptionTxt = '*** No Exceptions Found. Device Approved ***';
    };
    onclickClear(){
        $log.info('onclickClear Onclick');
        this.exceptionTxt = '';
    };
}


export default TcDeviceApprovalController;
